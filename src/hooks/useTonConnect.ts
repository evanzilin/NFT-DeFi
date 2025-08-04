import { CHAIN } from "@tonconnect/sdk";
import { useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";
import { Address, Sender, SenderArguments } from "@ton/core";
import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { backend } from "@/services/backend";
import useInterval from "./useInterval";
import { LSService } from "@/services/storage";
import { TonClient } from "@ton/ton";
import { fromNano } from "@ton/core";
import { defaultEndpoint } from "@/config";
import { sleep } from "../utils/common";
import { sendGtag } from "@/utils/stats";
import { useDispatch, useSelector } from "react-redux";
import { actions, RootState } from "@/state/reducer";

export function useTonConnect(): {
  sender: Sender;
  connected: boolean;
  wallet: string | null;
  network: CHAIN | null;
  balance: string | null;
  fetchBalance: () => Promise<string | null>;
} {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const firstProofLoading = useRef<boolean>(true);
  const [authorized, setAuthorized] = useState(false);

  const isBalanceRequestPending = useRef<boolean>(false);
  const { balance, balanceAge } = useSelector((state: RootState) => state);
  const dispatch = useDispatch()

  const recreateProofPayload = useCallback(async () => {
    if (firstProofLoading.current) {
      tonConnectUI.setConnectRequestParameters({ state: "loading" });
      firstProofLoading.current = false;
    }

    try {
      const payload = await backend.generatePayload();
      if (payload) {
        tonConnectUI.setConnectRequestParameters({
          state: "ready",
          value: payload,
        });
      } else {
        // Allow connection without backend payload for basic wallet connection
        console.warn("Backend payload unavailable, allowing basic connection");
        tonConnectUI.setConnectRequestParameters(null);
      }
    } catch (error) {
      console.error("Failed to generate payload:", error);
      // Allow connection without backend payload for basic wallet connection
      tonConnectUI.setConnectRequestParameters(null);
    }
  }, [tonConnectUI, firstProofLoading]);

  if (firstProofLoading.current) {
    recreateProofPayload();
  }

  useInterval(recreateProofPayload, 1200000);

  useEffect(() => {
    recreateProofPayload();
  }, [tonConnectUI]);

  const fetchBalance = useCallback(async () => {
    if (!wallet?.account.address) {
      console.log("No account")
      // dispatch(actions.setBalance(null))
      return null;
    }
    if (isBalanceRequestPending.current) {
      console.log("SKIP: already fetching");
      return null;
    }
    
    console.log("Not pending, fetching new")
    isBalanceRequestPending.current = true;
    const date = Date.now();
    /* console.log(
      "Request dates:",
      balanceLastRequestDate,
      balanceLastRequestDate && balanceLastRequestDate - date,
      date
    );
    console.log("Pending:", isBalanceRequestPending); */

    /* if (balanceAge && balanceAge > 0) {
      if (date - balanceAge < 10000) {
        return balance;
      }
    } */

    try {
      const client = new TonClient({
        endpoint: defaultEndpoint,
      });
      await sleep(500);
      const balance = await client.getBalance(
        Address.parse(wallet.account.address)
      );
      const balanceStr = fromNano(balance).toString();
      console.log("Received balance:", balanceStr)
      await sleep(500);
      dispatch(actions.setBalance(balanceStr));
      dispatch(actions.setBalanceAge(date));
      return balanceStr;
    } catch (error: any) {
      console.error("Error fetching balance:", error);
      // dispatch(actions.setBalance(null));
      return balance;
    } finally {
      isBalanceRequestPending.current = false;
    }
  }, [wallet?.account.address]);

  useEffect(() => {
    console.log("Fetching balance")
    fetchBalance().then((res) => {
      console.log("Fetching balance again")
      if (!res) fetchBalance();
    });
  }, [wallet?.account.address]);

  useEffect(
    () =>
      tonConnectUI.onStatusChange(async (w) => {
        if (!w) {
          setAuthorized(false);
          return;
        }
        // const payload = await backend.generatePayload()
        console.log("Items:", w.connectItems);

        sendGtag("wallet_connect", {
          wallet: w.account.address,
        });

        let retryCount = 0;
        while (!w.connectItems && retryCount < 5) {
          await new Promise((resolve) => setTimeout(resolve, 500));
          retryCount++;
        }

        if (!w.connectItems) {
          console.error("Connect items are still undefined after retries.");
          // Don't disconnect if we don't have a valid token, just log the warning
          const accessToken = LSService.getTonAuthToken();
          if (accessToken) {
            const checkResult = await backend.checkToken(accessToken);
            if (!checkResult) {
              console.warn("Invalid token, clearing stored token");
              LSService.deleteTonAuthToken();
            }
          } else {
            console.warn("No stored auth token found");
          }
          // Don't automatically disconnect - let the user remain connected for basic operations
          return;
        }

        console.log("Connect items:", w.connectItems);

        if (w.connectItems?.tonProof && "proof" in w.connectItems.tonProof) {
          backend
            .checkWalletRights(w.connectItems.tonProof.proof, w.account)
            .then((res) => {
              console.log(res);
              if (res) {
                LSService.setTonAuthToken(res);
              }
              backend.checkToken().then((res) => {
                console.log(res);
              });
            });
          // await TonProofDemoApi.checkProof(w.connectItems.tonProof.proof, w.account);
        }

        /* if (!TonProofDemoApi.accessToken) {
				tonConnectUI.disconnect();
				setAuthorized(false);
				return;
			} */

        // setAuthorized(true);
      }),
    [tonConnectUI]
  );

  return {
    sender: {
      send: async (args: SenderArguments) => {
        try {
          await tonConnectUI.sendTransaction({
            messages: [
              {
                address: args.to.toString(),
                amount: args.value.toString(),
                payload: args.body?.toBoc().toString("base64"),
              },
            ],
            validUntil: Date.now() + 300000,
          });
          return; // Success, exit the retry loop
        } catch (error: any) {
          console.error(`Transaction failed:`, error);

          // Check if this is a user cancellation
          if (
            error?.message?.includes("cancelled") ||
            error?.message?.includes("rejected") ||
            error?.message?.includes("denied") ||
            error?.message?.includes("User rejected") ||
            error?.name === "UserRejectsError" ||
            error?.code === 4001 ||
            error?.code === 300
          ) {
            // Re-throw cancellation errors so they can be handled upstream
            throw new Error("Transaction was cancelled by user");
          }

          // Re-throw all other errors as well
          throw error;
        }
      },
      address: wallet?.account.address
        ? Address.parse(wallet?.account.address as string)
        : undefined,
    },
    connected: !!wallet?.account.address,
    wallet: wallet?.account.address ?? null,
    network: wallet?.account.chain ?? null,
    balance,
    fetchBalance,
  };
}
