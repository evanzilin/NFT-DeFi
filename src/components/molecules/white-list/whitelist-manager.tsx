import React, { useState, useMemo, useEffect } from "react";
import ActionBar from "@/components/atomics/action-bar";
import SearchInput from "@/components/atomics/search-input";
import WhitelistTable from "@/components/atomics/whitelist-table";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { WalletListItem } from "@/services/backend";
import CheckIcon from "@/components/atomics/check-icon";

interface WhitelistManagerProps {
  whiteListItems: WalletListItem[];
  activeTab: string;
  mode: "add" | "remove";
  onWhitelistAction: (wallets: string[], isAdd: boolean) => void;
  showTotalCount?: boolean;
  preSelectedWallets?: Set<string>;
  onSelectionChange?: (selectedWallets: Set<string>) => void;
}

const WhitelistManager = ({
  whiteListItems,
  activeTab,
  mode,
  onWhitelistAction,
  showTotalCount,
  preSelectedWallets,
  onSelectionChange,
}: WhitelistManagerProps) => {
  const [selectedWallets, setSelectedWallets] = useState<Set<string>>(preSelectedWallets || new Set());
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage] = useState(10); 
  const [currentItemsShown, setCurrentItemsShown] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    if (preSelectedWallets) {
      setSelectedWallets(preSelectedWallets);
    }
  }, [preSelectedWallets]);

  // Notify parent component of selection changes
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
    
    return filtered.slice(0, currentItemsShown);
  }, [whiteListItems, searchTerm, currentItemsShown]);

  const totalFilteredItems = useMemo(() => {
    if (!searchTerm.trim()) {
      return whiteListItems;
    }
    
    const searchLower = searchTerm.toLowerCase();
    return whiteListItems.filter(item => 
      item.wallet.toLowerCase().includes(searchLower) ||
      item.profile.toLowerCase().includes(searchLower)
    );
  }, [whiteListItems, searchTerm]);

  useEffect(() => {
    if (filteredWhitelistItems.length === 0) {
      setIsAllSelected(false);
    } else {
      const allFilteredSelected = filteredWhitelistItems.every(item => 
        selectedWallets.has(item.wallet)
      );
      setIsAllSelected(allFilteredSelected);
    }
  }, [filteredWhitelistItems, selectedWallets]);

  useEffect(() => {
    if (mode === "remove" && whiteListItems.length > 0 && currentItemsShown === 0) {
      setCurrentItemsShown(Math.min(itemsPerPage, whiteListItems.length));
    } else if (mode === "add" && currentItemsShown === 0) {
      setCurrentItemsShown(itemsPerPage);
    }
  }, [whiteListItems.length, itemsPerPage, currentItemsShown, mode]);

  const handleSelectAll = () => {
    if (!isAllSelected) {
      const newSelectedWallets = new Set(selectedWallets);
      filteredWhitelistItems.forEach(item => newSelectedWallets.add(item.wallet));
      setSelectedWallets(newSelectedWallets);
    } else {
      const newSelectedWallets = new Set(selectedWallets);
      filteredWhitelistItems.forEach(item => newSelectedWallets.delete(item.wallet));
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
    const wallets = Array.from(selectedWallets);
    onWhitelistAction(wallets, mode === "add" ? true : false);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentItemsShown(itemsPerPage); 
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      if (hasMoreItems) {
        setCurrentItemsShown(prev => prev + itemsPerPage);
      } else {
        setCurrentItemsShown(itemsPerPage);
      }
      setIsLoadingMore(false);
    }, 500);
  };

  const hasMoreItems = currentItemsShown < totalFilteredItems.length;

  const tableData = mode === "remove" ? filteredWhitelistItems : whiteListItems;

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
      
      <div className="flex items-center justify-between gap-2 mt-[18px] mb-[18px]">
        <div
          className={`relative w-[24px] h-[24px] pointer-events-auto cursor-pointer border-2 rounded-sm flex items-center justify-center transition-all duration-200 `}
          onClick={() => {handleSelectAll()}}
        >
          {isAllSelected && (
            <CheckIcon
              className="absolute left-[0px] top-[-7px] w-[31px] h-[28px]"
              color="#FF0000"
            />  
          )}
        </div>
        <SearchInput 
          className="w-full bg-light-gray border-none" 
          placeholder="Search by wallet address..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      
      <WhitelistTable
        whitelist={tableData}
        toggleSelect={toggleSelect}
        selectedWallets={selectedWallets}
        showCheckbox={activeTab !== "eligible"}
        showRemove={activeTab === "eligible"}
      />

      {totalFilteredItems.length > itemsPerPage && (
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