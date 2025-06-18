import React, { useState } from "react";
import ActionBar from "@/components/atomics/action-bar";
import SearchInput from "@/components/atomics/search-input";
import WhitelistTable from "@/components/atomics/whitelist-table";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { WalletListItem } from "@/services/backend";

interface WhitelistRequestProps {
  whiteListItems: WalletListItem[];
  activeTab: string;
  addWhitelist: (wallets: string[]) => void;
}

const WhitelistRequest = ({
  whiteListItems,
  activeTab,
  addWhitelist,
}: WhitelistRequestProps) => {
 
    const [selectedWallets, setSelectedWallets] = useState<Set<string>>(new Set());

    const toggleSelect = (wallet: string) => {
      console.log("toggleSelect", wallet);
      const newSelectedWallets = new Set(selectedWallets);
      if (newSelectedWallets.has(wallet)) {
        newSelectedWallets.delete(wallet);
      } else {
        newSelectedWallets.add(wallet);
      }
      setSelectedWallets(newSelectedWallets);
    };

    const handleAddWhitelist = () => {
      const wallets = Array.from(selectedWallets);
      addWhitelist(wallets);
    };

    console.log("selectedWallets", selectedWallets);


  return (
    <div className="w-full px-[30px] pt-[10px] text-center">
      <ActionBar
        action="add"
        count={selectedWallets.size}
        onClick={handleAddWhitelist}
      />
      <SearchInput className="mt-[18px] mb-[18px] bg-light-gray border-none" />
      <WhitelistTable
        whitelist={whiteListItems}
        toggleSelect={toggleSelect}
        selectedWallets={selectedWallets}
        showCheckbox={activeTab !== "eligible"}
        showRemove={activeTab === "eligible"}
      />

      <LoadMoreButton isLoading={false} hasMore={true} onLoadMore={() => {}} />
    </div>
  );
};

export default WhitelistRequest;
