import { useEffect, useState } from "react";
import {
  Address,
  beginCell,
  fromNano,
  OpenedContract,
  toNano,
} from "@ton/core";
import {
  CollectionMintParams,
  SimpleNftMaster,
} from "../contracts/SimpleNFTMaster/tact_SimpleNFTMaster";
import { useAsyncInitialize } from "./useAsyncInitialize";
import { useTonClient } from "./useTonCLient";
import { masterTonContract } from "../config";
import { useTonConnect } from "./useTonConnect";
import {
  SimpleNftCollection,
  Withdraw,
} from "../contracts/SimpleNFTMaster/tact_SimpleNFTCollection";

const sleep = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time));

export function useMasterContract() {
  const { client } = useTonClient();
  const { wallet, sender } = useTonConnect();
  const [balance, setBalance] = useState<string | null>();

  const masterContract = useAsyncInitialize(async () => {
    if (!client || !wallet) return;

    const contract: any = SimpleNftMaster.fromAddress(
      Address.parse(masterTonContract)
    );

    return client.open(contract) as OpenedContract<SimpleNftMaster>;
  }, [client, wallet]);

  const collectionContract = useAsyncInitialize(async () => {
    if (!masterContract || !client || !wallet) return;

    const cllectionIndex = await masterContract.getGetNextCollectionIndex();

    const collectionAddress =
      await masterContract.getGetCollectionAddressByIndex(cllectionIndex);

    if (!collectionAddress) {
      throw new Error("Address not found");
    }
    const contract: any = SimpleNftCollection.fromAddress(collectionAddress);

    return client.open(contract);
  }, [masterContract]);

  useEffect(() => {
    async function getBalance() {
      if (!collectionContract) return;
      setBalance(null);
      const balance = (await collectionContract.getGetCollectionData())
        .itemPrice;
      setBalance(fromNano(balance));
      await sleep(5000);
      getBalance();
    }

    getBalance();
  }, [collectionContract]);

  return {
    collectionAddress: collectionContract?.address.toString(),
    balance: balance,
    mint: async () => {
      return new Promise((resolve, reject) => {
        if (!wallet) {
          resolve(false);
          return;
        }

        console.log("Owner address: ", wallet, Address.parse(wallet));
        const OFFCHAIN_CONTENT_PREFIX = 0x01;
        const string_first =
          "https://s.getgems.io/nft/c/66eb584daac141e834f514c1/meta.json";
        const string_content =
          "https://s.getgems.io/nft/c/66eb584daac141e834f514c1/1/meta.json";
        const content = beginCell()
          .storeInt(OFFCHAIN_CONTENT_PREFIX, 8)
          .storeBuffer(Buffer.from(string_first))
          .endCell();
        const nftContent = beginCell()
          .storeInt(OFFCHAIN_CONTENT_PREFIX, 8)
          .storeBuffer(Buffer.from(string_content))
          .endCell();
        const myRoyaltyParams = {
          $$type: "RoyaltyParams" as "RoyaltyParams",
          numerator: 100n, // 350n = 35%
          denominator: 1000n,
          destination: Address.parse(wallet),
        };
        const message: CollectionMintParams = {
          $$type: "CollectionMintParams",
          queryId: 0n,
          owner_address: Address.parse(wallet),
          nft_price: 5000000000n,
          mint_limit: 10000n,
          collection_content: content,
          nft_individual_content_url: nftContent,
          royalty_params: myRoyaltyParams,
        };

        masterContract
          ?.send(
            sender,
            {
              value: toNano("1.5"),
            },
            message
          )
          .then((result) => {
            console.log("Result: ", result);
            resolve(true);
          })
          .catch((e) => {
            console.log("Error: ", e);
            resolve(false);
          });
      });
    },
    withdraw: async () => {
      return new Promise((resolve, reject) => {
        if (!wallet) {
          resolve(false);
          return;
        }

        const message: any = {
          // Withdraw
          $$type: "withdraw",
        };

        masterContract
          ?.send(
            sender,
            {
              value: toNano("0.3"),
            },
            {
              $$type: "Withdraw",
              to: Address.parse(wallet),
            }
          )
          .then((result) => {
            console.log("Result: ", result);
            resolve(true);
          })
          .catch((e) => {
            console.log("Error: ", e);
            resolve(false);
          });
      });
    },
  };
}
