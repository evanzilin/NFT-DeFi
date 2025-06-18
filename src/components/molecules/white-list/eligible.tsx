import React, { useState } from "react";
import SearchInput from "@/components/atomics/search-input";
import WhitelistTable from "@/components/atomics/whitelist-table";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { WalletListItem } from "@/services/backend";

interface WhitelistEligibleProps {
  whiteListItems: WalletListItem[];
  activeTab: string;
}

const WhitelistEligible = ({
  whiteListItems,
  activeTab,
}: WhitelistEligibleProps) => {
  

  return (
    <div className="w-full px-[30px] pt-[10px] text-center">
      <div className="flex justify-between gap-[18px]">
        <button className="flex flex-col items-center justify-center bg-primary-blue text-[20px] p-[10px] hover:opacity-80">
          <span>UPLOAD ELIGIBLE LIST</span>
        </button>
        <button className="flex flex-col items-center justify-center bg-primary-blue text-[20px] p-[10px] hover:opacity-80">
          <span>SYNC WITH REQUESTS</span>
        </button>
      </div>

      <SearchInput className="mt-[18px] mb-[18px] bg-light-gray border-none" />
      <WhitelistTable
        whitelist={whiteListItems}
        toggleSelect={() => {}}
        selectedWallets={new Set()}
        showCheckbox={activeTab !== "eligible"}
        showRemove={activeTab === "eligible"}
      />

      <LoadMoreButton isLoading={false} hasMore={true} onLoadMore={() => {}} />
    </div>
  );
};

export default WhitelistEligible;
