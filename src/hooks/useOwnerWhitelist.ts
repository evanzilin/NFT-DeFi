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
    
    setIsLoading(true);
    
    try {
      const response = await updateWhitelistMultiple(wallets, collection, true);
      console.log(response, "response");
      
      if (response) {
        snackbar.enqueueSnackbar("Transaction sent successfully", {
          variant: "info",
          autoHideDuration: 2000,
        });
        
        // Wait for transaction to be processed
        await sleep(10000);
        
        try {
          const whitelist = await backend.refreshCollectionWhitelist({
            collection,
            profiles: wallets
          });
          console.log(whitelist, "whitelist");
          
          // Verify the transaction was actually successful by checking if whitelist changed
          const currentWhitelist = await backend.getCollectionWhitelist(collection);
          const newWallets = wallets.filter(wallet => 
            currentWhitelist.some(item => item.wallet === wallet)
          );
          
          if (newWallets.length > 0) {
            snackbar.enqueueSnackbar("Whitelist updated successfully", {
              variant: "success",
              autoHideDuration: 2000,
            });
          } else {
            snackbar.enqueueSnackbar("Transaction may have been cancelled or failed", {
              variant: "warning",
              autoHideDuration: 3000,
            });
          }
          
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
      console.error("Error adding whitelist:", error);
      snackbar.enqueueSnackbar("Transaction was cancelled or failed", {
        variant: "error",
        autoHideDuration: 2000,
      });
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
    
    setIsLoading(true);
    
    try {
      const response = await updateWhitelistMultiple(wallets, collection, false);
      console.log(response, "response");
      await backend.refreshCollectionWhitelist({
          collection,
          profiles: wallets
       });
      fetchWhitelist();

    } catch (error) {
      console.error("Error removing whitelist:", error);
      snackbar.enqueueSnackbar("Transaction was cancelled or failed", {
        variant: "error",
        autoHideDuration: 2000,
      });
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