import React, { useState, useMemo, useEffect } from "react";
import ActionBar from "@/components/atomics/action-bar";
import SearchInput from "@/components/atomics/search-input";
import WhitelistTable from "@/components/atomics/whitelist-table";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { WalletListItem } from "@/services/backend";
import CheckIcon from "@/components/atomics/check-icon";
import { useSnackbar } from "notistack";


interface WhitelistManagerProps {
  whiteListItems: WalletListItem[];
  activeTab: string;
  mode: "add" | "remove";
  onWhitelistAction: (wallets: string[], isAdd: boolean) => void;
  showTotalCount?: boolean;
  preSelectedWallets?: Set<string>;
  onSelectionChange?: (selectedWallets: Set<string>) => void;
  loadMoreData?: (offset: number) => Promise<number>;
  currentPage?: number;
  onPageChange?: (page: number) => void;
}

const WhitelistManager = ({
  whiteListItems,
  activeTab,
  mode,
  onWhitelistAction,
  showTotalCount,
  preSelectedWallets,
  onSelectionChange,
  loadMoreData,
  currentPage = 1,
  onPageChange,
}: WhitelistManagerProps) => {
  const [selectedWallets, setSelectedWallets] = useState<Set<string>>(preSelectedWallets || new Set());
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage] = useState(50); 
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (preSelectedWallets) {
      setSelectedWallets(preSelectedWallets);
    }
  }, [preSelectedWallets]);

  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange(selectedWallets);
    }
  }, [selectedWallets, onSelectionChange]);

  const filteredWhitelistItems = useMemo(() => {
    let filtered = whiteListItems;
    
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = whiteListItems.filter(item => 
        item.wallet.toLowerCase().includes(searchLower) ||
        item.profile.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  }, [whiteListItems, searchTerm]);

  const displayedItems = useMemo(() => {
    return filteredWhitelistItems;
  }, [filteredWhitelistItems]);

  const totalFilteredItems = filteredWhitelistItems;
  
  const potentiallyHasMore = whiteListItems.length % itemsPerPage === 0 && whiteListItems.length >= itemsPerPage;

  useEffect(() => {
    if (displayedItems.length === 0) {
      setIsAllSelected(false);
    } else {
      const allDisplayedSelected = displayedItems.every(item => 
        selectedWallets.has(item.wallet)
      );
      setIsAllSelected(allDisplayedSelected);
    }
  }, [displayedItems, selectedWallets]);



  const handleSelectAll = () => {
    if (!isAllSelected) {
      const newSelectedWallets = new Set(selectedWallets);
      displayedItems.forEach(item => newSelectedWallets.add(item.wallet));
      setSelectedWallets(newSelectedWallets);
    } else {
      const newSelectedWallets = new Set(selectedWallets);
      displayedItems.forEach(item => newSelectedWallets.delete(item.wallet));
      setSelectedWallets(newSelectedWallets);
    }
  };

  const toggleSelect = (wallet: string) => {
    const newSelectedWallets = new Set(selectedWallets);
    if (newSelectedWallets.has(wallet)) {
      newSelectedWallets.delete(wallet);
    } else {
      newSelectedWallets.add(wallet);
    }
    setSelectedWallets(newSelectedWallets);
  };

  const handleWhitelistAction = () => {
    if (selectedWallets.size === 0) {
      enqueueSnackbar(`Please select at least one wallet to ${mode}`, {
        variant: "error",
        autoHideDuration: 2000,
      });
      return;
    }
    
    const wallets = Array.from(selectedWallets);
    onWhitelistAction(wallets, mode === "add" ? true : false);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleLoadMore = async () => {
    if (!loadMoreData || !onPageChange) {
      return;
    }

    setIsLoadingMore(true);
    try {
      if ((currentPage === 1 || !currentPage) && potentiallyHasMore) {
        const nextPage = (currentPage || 1) + 1;
        const offset = (nextPage - 1) * itemsPerPage;
        const newItemsCount = await loadMoreData(offset);
        if (newItemsCount > 0) {
          onPageChange(nextPage);
        }
      } else {
        onPageChange(1);
        await loadMoreData(0);
      }
    } catch (error) {
      console.error("Error loading more data:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };


  const hasMoreItems = (currentPage === 1 || !currentPage) && Boolean(loadMoreData && potentiallyHasMore);

  const tableData = mode === "remove" ? displayedItems : displayedItems;

  return (
    <div className="w-full px-[30px] pt-[10px] text-center pb-[10px]">
      {showTotalCount && (
        <p className="text-[20px] pb-[20px] text-uppercase">
          Total wallets whitelisted: {totalFilteredItems.length}
        </p>
      )}
      
      <ActionBar
        action={mode}
        count={selectedWallets.size}
        onClick={handleWhitelistAction}
      />
      
      <div className="flex items-center justify-between gap-4 mt-[18px] mb-[10px]">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => {handleSelectAll()}}
        >
          <div className={`relative w-[24px] h-[24px] pointer-events-auto border-2 rounded-sm flex items-center justify-center transition-all duration-200`}>
            {isAllSelected && (
              <CheckIcon
                className="absolute left-[0px] top-[-7px] w-[31px] h-[28px]"
                color="#FF0000"
              />  
            )}
          </div>
        </div>
        <SearchInput 
          className="flex-1 bg-light-gray border-none" 
          placeholder="Search by wallet address..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      
      {displayedItems.length > 0 && (
        <div className="text-[12px] text-gray-500 mb-[8px] text-left px-[2px]">
          {selectedWallets.size} wallet{selectedWallets.size !== 1 ? 's' : ''} selected
        </div>
      )}
      
      <WhitelistTable
        whitelist={tableData}
        toggleSelect={toggleSelect}
        selectedWallets={selectedWallets}
        showCheckbox={activeTab !== "eligible"}
        showRemove={activeTab === "eligible"}
      />

      {loadMoreData && (potentiallyHasMore || (currentPage && currentPage > 1)) && (
        <LoadMoreButton 
          isLoading={isLoadingMore} 
          hasMore={hasMoreItems} 
          onLoadMore={handleLoadMore} 
        />
      )}
    </div>
  );
};

export default WhitelistManager; 