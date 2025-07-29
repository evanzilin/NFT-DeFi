import { useCallback, useEffect, useState } from "react";
import { backend, WalletListItem } from "@/services/backend";
import { useTonConnect } from "./useTonConnect";
import {
  useCollectionContract,
  whitelistActionPrice,
} from "./useCollectionContract";
import { useSnackbar } from "notistack";
import { sleep } from "../utils/common";

interface UseOwnerWhitelistProps {
  collection: string;
  initialPage?: number;
  initialTab?: "requests" | "listed";
}

export function useOwnerWhitelist({ collection, initialPage = 1, initialTab }: UseOwnerWhitelistProps) {
  const { connected, fetchBalance } = useTonConnect();
  const snackbar = useSnackbar();
  const [whitelistItems, setWhitelistItems] = useState<WalletListItem[]>([]);
  const [requestItems, setRequestItems] = useState<WalletListItem[]>([]);
  const [listedItems, setListedItems] = useState<WalletListItem[]>([]);
  const { updateWhitelistMultiple } = useCollectionContract();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddSuccessModal, setShowAddSuccessModal] = useState(false);
  const [showRemoveSuccessModal, setShowRemoveSuccessModal] = useState(false);
  const [lastProcessedWallets, setLastProcessedWallets] = useState<string[]>(
    []
  );
  const [lastAction, setLastAction] = useState<"add" | "remove" | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchWhitelistData = useCallback(async (whitelisted?: boolean, limit = 50, offset = 0, search?: string) => {
    if (!collection) return [];

    try {
      const whitelist = await backend.getCollectionWhitelist({
        collection,
        limit,
        offset,
        whitelisted,
        ...(search?.trim() && { search: search.trim() })
      });
      return whitelist;
    } catch (error) {
      console.error("Error fetching whitelist:", error);
      return [];
    }
  }, [collection]);

  const fetchAllWhitelistData = useCallback(async (page: number = 1, search?: string) => {
    if (!collection) return;

    try {
      const [requests, listed] = await Promise.all([
        fetchWhitelistData(false, 50, 0, search),
        fetchWhitelistData(true, 50, 0, search)
      ]);
      
      setRequestItems(requests);
      setListedItems(listed);
      
      setWhitelistItems([...requests, ...listed]);
    } catch (error) {
      console.error("Error fetching whitelist data:", error);
    }
  }, [collection, fetchWhitelistData]);

  const fetchWhitelist = fetchAllWhitelistData;

  useEffect(() => {
    fetchWhitelist(1, searchTerm);
  }, [fetchWhitelist, searchTerm]);

  const loadMoreRequests = useCallback(async (offset: number) => {
    if (searchTerm.trim()) {
      return 0;
    }
    
    const moreRequests = await fetchWhitelistData(false, 50, offset);
    setRequestItems(moreRequests);
    return moreRequests.length;
  }, [fetchWhitelistData, searchTerm]);

  const loadMoreListed = useCallback(async (offset: number) => {
    if (searchTerm.trim()) {
      return 0;
    }
    
    const moreListed = await fetchWhitelistData(true, 50, offset);
    setListedItems(moreListed);
    return moreListed.length;
  }, [fetchWhitelistData, searchTerm]);

  const refreshWhitelistData = useCallback(async (page: number = 1) => {
    await fetchAllWhitelistData(page, searchTerm);
  }, [fetchAllWhitelistData, searchTerm]);

  const manageWhitelist = async (wallets: string[], isAdd: boolean) => {
    if (!collection) return;
    const balance = await fetchBalance();
    const value = Number(whitelistActionPrice) * wallets.length + 0.05;
    if (balance && Number(balance) < value) {
      snackbar.enqueueSnackbar("Insufficient balance", {
        variant: "error",
        autoHideDuration: 1000,
      });
      return;
    }

    try {
      const response = await updateWhitelistMultiple(
        wallets,
        collection,
        isAdd
      );
      setIsLoading(true);
      console.log(response, "response");

      if (response) {
        snackbar.enqueueSnackbar("Transaction sent successfully", {
          variant: "info",
          autoHideDuration: 2000,
        });

        await sleep(20000);

        try {
          let whitelist = await backend.refreshCollectionWhitelist({
            collection,
            profiles: wallets,
          });
          console.log(whitelist, "whitelist");
          const reindexTest =
            whitelist[whitelist.length - 1].is_whitelisted === isAdd;
          console.log("Reindex test:", reindexTest);

          if (!reindexTest) {
            await sleep(10000);
            whitelist = await backend.refreshCollectionWhitelist({
              collection,
              profiles: wallets,
            });
          }

          setLastProcessedWallets(wallets);
          setLastAction(isAdd ? "add" : "remove");

          if (isAdd) {
            setShowAddSuccessModal(true);
          } else {
            setShowRemoveSuccessModal(true);
          }

          fetchWhitelist();
        } catch (refreshError) {
          console.error("Error refreshing whitelist:", refreshError);
          snackbar.enqueueSnackbar(
            "Error verifying transaction. Please refresh manually.",
            {
              variant: "warning",
              autoHideDuration: 3000,
            }
          );
        }
      } else {
        snackbar.enqueueSnackbar("Transaction failed to send", {
          variant: "error",
          autoHideDuration: 2000,
        });
      }
    } catch (error: any) {
      console.error(`Error ${isAdd ? "adding" : "removing"} whitelist:`, error);

      if (error?.message?.includes("cancelled by user")) {
        snackbar.enqueueSnackbar("Transaction was cancelled", {
          variant: "info",
          autoHideDuration: 2000,
        });
      } else {
        snackbar.enqueueSnackbar("Transaction failed", {
          variant: "error",
          autoHideDuration: 2000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const closeAddSuccessModal = () => {
    setShowAddSuccessModal(false);
    setLastProcessedWallets([]);
    setLastAction(null);
    refreshWhitelistData(1);
  };

  const closeRemoveSuccessModal = () => {
    setShowRemoveSuccessModal(false);
    setLastProcessedWallets([]);
    setLastAction(null);
    refreshWhitelistData(1);
  };

  return {
    whitelistItems,
    requestItems,
    listedItems,
    manageWhitelist,
    isLoading,
    showAddSuccessModal,
    showRemoveSuccessModal,
    lastProcessedWallets,
    closeAddSuccessModal,
    closeRemoveSuccessModal,
    loadMoreRequests,
    loadMoreListed,
    refreshWhitelistData,
    fetchWhitelistData,
    searchTerm,
    setSearchTerm,
  };
}
