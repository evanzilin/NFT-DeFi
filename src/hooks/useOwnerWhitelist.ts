import { useCallback, useEffect, useState } from "react";
import { backend, WalletListItem } from "@/services/backend";
import { useTonConnect } from "./useTonConnect";
import { useCollectionContract, whitelistActionPrice } from "./useCollectionContract";
import { useSnackbar } from "notistack";
import { sleep } from "../utils/common";


interface UseOwnerWhitelistProps {
  collection: string;
}

export function useOwnerWhitelist({ collection }: UseOwnerWhitelistProps) {
  const { connected, fetchBalance } = useTonConnect();
  const snackbar = useSnackbar();
  const [whitelistItems, setWhitelistItems] = useState<WalletListItem[]>([]);
  const { updateWhitelistMultiple } = useCollectionContract();
  const [isLoading, setIsLoading] = useState(false);

  const fetchWhitelist = useCallback(async () => {
    if (!collection) return;
    
    try {
      const whitelist = await backend.getCollectionWhitelist(collection);
      console.log(whitelist, "whitelist");
      setWhitelistItems(whitelist);
    } catch (error) {
      console.error("Error fetching whitelist:", error);
    }
  }, [collection]);

  useEffect(() => {
    fetchWhitelist();
  }, [fetchWhitelist]);

  const addWhitelist = async (wallets: string[]) => {
    if (!collection) return;
    const balance = await fetchBalance();
    const value = (Number(whitelistActionPrice) * wallets.length) + 0.05;
    if (balance && Number(balance) < value) {
      snackbar.enqueueSnackbar("Insufficient balance", {
        variant: "error",
        autoHideDuration: 1000,
      });
      return;
    }
    console.log(wallets, "wallets");
    try {
      const response = await updateWhitelistMultiple(wallets, collection, true);
      setIsLoading(true);
      console.log(response, "response");
      if (response) {
        snackbar.enqueueSnackbar("Whitelist added successfully", {
          variant: "success",
          autoHideDuration: 1000,
        });
        await sleep(10000);
        await backend.refreshCollectionWhitelist({
          collection,
          profiles: wallets
        });
        fetchWhitelist();
      }
    } catch (error) {
      console.error("Error adding whitelist:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeWhitelist = async (wallets: string[]) => {
    if (!collection) return;
    const balance = await fetchBalance();
    const value = (Number(whitelistActionPrice) * wallets.length) + 0.05;
    if (balance && Number(balance) < value) {
      snackbar.enqueueSnackbar("Insufficient balance", {
        variant: "error",
        autoHideDuration: 1000,
      });
      return;
    }
    try {
      setIsLoading(true);
      const response = await updateWhitelistMultiple(wallets, collection, false);
      console.log(response, "response");
      await backend.refreshCollectionWhitelist({
          collection,
          profiles: wallets
       });
      fetchWhitelist();
    } catch (error) {
      console.error("Error removing whitelist:", error);
    } finally {
      setIsLoading(false);
    }
  }


  return {
    whitelistItems,
    addWhitelist,
    removeWhitelist,
    isLoading,
  };
}