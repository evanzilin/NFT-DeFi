import { CHAIN, TonProofItemReplySuccess } from "@tonconnect/sdk";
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

// Global state to prevent multiple concurrent balance fetches across all hook instances
let globalBalanceFetchInProgress = false;

export function useTonConnect(): {
  sender: Sender;
  connected: boolean;
  wallet: string | null;
  network: CHAIN | null;
  balance: string | null;
  fetchBalance: () => Promise<string | null>;
  recreatePayloadFunction: () => Promise<void>;
} {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const firstProofLoading = useRef<boolean>(true);
  const [authorized, setAuthorized] = useState(false);

  const isBalanceRequestPending = useRef<boolean>(false);
  const balance = useSelector((state: RootState) => state.balance);
  const balanceAge = useSelector((state: RootState) => state.balanceAge);
  const dispatch = useDispatch();

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = LSService.getTonAuthToken();

      if (savedToken) {
        // Looking for token on backend
        const valid = await backend.checkToken(savedToken);
        if (valid) {
          setAuthorized(true);
          console.log("✅ Using saved auth token");
          return;
        } else {
          console.warn("❌ Saved token invalid, clearing");
          LSService.deleteTonAuthToken();
        }
      }

      if (tonConnectUI.wallet?.connectItems?.tonProof) {
        const tonProof = tonConnectUI.wallet.connectItems.tonProof;

        // Test the success reply
        if (tonProof && "proof" in tonProof) {
          const successProof = tonProof as TonProofItemReplySuccess;

          const token = await backend.checkWalletRights(
            successProof.proof,
            tonConnectUI.wallet.account
          );

          if (token) {
            LSService.setTonAuthToken(token);
            LSService.updateAuthVersion();
            setAuthorized(true);
            console.log("✅ Auth token created on init");
          }
        } else {
          console.warn("⚠️ tonProof is error:", tonProof);
        }
      }
    };

    initAuth();

    const unsubscribe = tonConnectUI.onStatusChange(async w => {
      handleWalletStatus(w);
    });

    if (tonConnectUI.wallet) {
      handleWalletStatus(tonConnectUI.wallet);
    }

    return () => {
      unsubscribe();
    };
  }, [tonConnectUI]);

  const recreatePayloadFunction = async () => {
    if (firstProofLoading.current) {
      tonConnectUI.setConnectRequestParameters({ state: "loading" });
      firstProofLoading.current = false;
    }

    try {
      const payload = await backend.generatePayload();
      // console.log("Generated payload:", payload);
      if (payload) {
        tonConnectUI.setConnectRequestParameters({
          state: "ready",
          value: payload,
        });
        // payload.tonProof && LSService.setTonAuthToken(payload.tonProof);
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
  };

  const recreateProofPayload = useCallback(recreatePayloadFunction, [
    tonConnectUI,
    firstProofLoading,
  ]);

  if (firstProofLoading.current) {
    recreateProofPayload();
  }

  useInterval(recreateProofPayload, 1200000);

  useEffect(() => {
    recreateProofPayload();
  }, [tonConnectUI]);

  const handleWalletStatus = async (w: any) => {
    if (!w) {
      setAuthorized(false);
      return;
    }

    sendGtag("wallet_connect", {
      wallet: w.account.address,
    });

    let retryCount = 0;
    while (!w.connectItems && retryCount < 5) {
      await new Promise(resolve => setTimeout(resolve, 500));
      retryCount++;
    }

    if (!w.connectItems) {
      // console.error("Connect items are still undefined after retries.");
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
      return;
    }

    const tonProof = w.connectItems.tonProof;

    if (tonProof) {
      try {
        // Отправляем proof на бэкенд для проверки
        const token = await backend.checkWalletRights(
          tonProof.proof,
          w.account
        );
        if (token) {
          // Сохраняем токен для последующего использования
          LSService.setTonAuthToken(token);
          LSService.updateAuthVersion();
          setAuthorized(true);
          console.log("Authorized with backend, token saved");
        } else {
          console.warn("Backend did not return auth token");
        }
      } catch (err) {
        console.error("Failed to verify tonProof:", err);
        setAuthorized(false);
      }
    }
  };

  const fetchBalance = useCallback(async () => {
    if (!wallet?.account.address) {
      return null;
    }

    if (globalBalanceFetchInProgress || isBalanceRequestPending.current) {
      return balance;
    }

    const date = Date.now();
    if (balanceAge && balanceAge > 0) {
      if (date - balanceAge < 10000) {
        return balance;
      }
    }

    globalBalanceFetchInProgress = true;
    isBalanceRequestPending.current = true;

    try {
      const client = new TonClient({
        endpoint: defaultEndpoint,
      });
      await sleep(500);
      const balanceResult = await client.getBalance(
        Address.parse(wallet.account.address)
      );
      const balanceStr = fromNano(balanceResult).toString();
      await sleep(500);
      dispatch(actions.setBalance(balanceStr));
      dispatch(actions.setBalanceAge(date));
      return balanceStr;
    } catch (error: any) {
      console.error("Error fetching balance:", error);
      return balance;
    } finally {
      globalBalanceFetchInProgress = false;
      isBalanceRequestPending.current = false;
    }
  }, [wallet?.account.address, balance, balanceAge, dispatch]);

  useEffect(() => {
    if (wallet?.account.address) {
      fetchBalance();
    }
  }, [wallet?.account.address, fetchBalance]);

  useEffect(() => {
    const unsubscribe = tonConnectUI.onStatusChange(async w => {
      handleWalletStatus(w);
    });

    if (tonConnectUI.wallet) {
      handleWalletStatus(tonConnectUI.wallet);
    }

    return () => {
      unsubscribe();
    };
  }, [tonConnectUI]);

  /* useEffect(
    () => tonConnectUI.onStatusChange(handleWalletStatus),
    [tonConnectUI]
  ); */

  return {
    sender: {
      send: async (args: SenderArguments) => {
        // Check if wallet is connected before attempting to send transaction
        if (!wallet?.account.address) {
          throw new Error("Wallet is not connected");
        }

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
    recreatePayloadFunction,
    fetchBalance,
  };
}
