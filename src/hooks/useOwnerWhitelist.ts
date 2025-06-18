import { useCallback, useEffect, useState } from "react";
import { backend, WalletListItem } from "@/services/backend";
import { useTonConnect } from "./useTonConnect";
import { useCollectionContract } from "./useCollectionContract";

interface UseOwnerWhitelistProps {
  collection: string;
}

export function useOwnerWhitelist({ collection }: UseOwnerWhitelistProps) {
  const { connected } = useTonConnect();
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
    console.log(wallets, "wallets");
    try {
      setIsLoading(true);
      const response = await updateWhitelistMultiple(wallets, collection, true);
      console.log(response, "response");
      fetchWhitelist();
    } catch (error) {
      console.error("Error adding whitelist:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeWhitelist = async (wallets: string[]) => {
    if (!collection) return;
    console.log(wallets, "wallets");
    try {
      setIsLoading(true);
      const response = await updateWhitelistMultiple(wallets, collection, false);
      console.log(response, "response");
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