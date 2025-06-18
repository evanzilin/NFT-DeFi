import React, { useState } from "react";
import ActionBar from "@/components/atomics/action-bar";
import SearchInput from "@/components/atomics/search-input";
import WhitelistTable from "@/components/atomics/whitelist-table";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { WalletListItem } from "@/services/backend";

interface WhitelistListedProps {
  whiteListItems: WalletListItem[];
  activeTab: string;
  removeWhitelist: (wallets: string[]) => void;
}

const WhitelistListed = ({
  whiteListItems,
  activeTab,
  removeWhitelist,
}: WhitelistListedProps) => {
  
  const [selectedWallets, setSelectedWallets] = useState<Set<string>>(new Set());

    const toggleSelect = (wallet: string) => {
      const newSelectedWallets = new Set(selectedWallets);
      if (newSelectedWallets.has(wallet)) {
        newSelectedWallets.delete(wallet);
      } else {
        newSelectedWallets.add(wallet);
      }
      setSelectedWallets(newSelectedWallets);
    };
    console.log("selectedWallets", selectedWallets);

    const handleRemoveWhitelist = () => {
      const wallets = Array.from(selectedWallets);
      removeWhitelist(wallets);
    };

  return (
    <div className="w-full px-[30px] pt-[10px] text-center">
      <p className="text-[20px] pb-[20px]">
        Total wallets whitelisted: {whiteListItems.length}
      </p>
      <ActionBar
        action="remove"
        count={selectedWallets.size}
        onClick={handleRemoveWhitelist}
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

export default WhitelistListed;
