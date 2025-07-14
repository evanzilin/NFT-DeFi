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
      const whitelist = await backend.getCollectionWhitelist(collection, 1000, 0);
      setWhitelistItems(whitelist);
    } catch (error) {
      console.error("Error fetching whitelist:", error);
    }
  }, [collection]);

  useEffect(() => {
    fetchWhitelist();
  }, [fetchWhitelist]);

  const manageWhitelist = async (wallets: string[], isAdd: boolean) => {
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
      const response = await updateWhitelistMultiple(wallets, collection, isAdd);
      setIsLoading(true);
      console.log(response, "response");
      
      if (response) {
        snackbar.enqueueSnackbar("Transaction sent successfully", {
          variant: "info",
          autoHideDuration: 2000,
        });
        
        await sleep(10000);
        
        try {
          const whitelist = await backend.refreshCollectionWhitelist({
            collection,
            profiles: wallets
          });
          console.log(whitelist, "whitelist");
          
          fetchWhitelist();
        } catch (refreshError) {
          console.error("Error refreshing whitelist:", refreshError);
          snackbar.enqueueSnackbar("Error verifying transaction. Please refresh manually.", {
            variant: "warning",
            autoHideDuration: 3000,
          });
        }
      } else {
        snackbar.enqueueSnackbar("Transaction failed to send", {
          variant: "error",
          autoHideDuration: 2000,
        });
      }
    } catch (error) {
      console.error(`Error ${isAdd ? 'adding' : 'removing'} whitelist:`, error);
      snackbar.enqueueSnackbar("Transaction was cancelled or failed", {
        variant: "error",
        autoHideDuration: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    whitelistItems,
    manageWhitelist,
    isLoading,
  };
}