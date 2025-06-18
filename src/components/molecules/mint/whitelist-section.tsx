import * as React from "react";
import { useState } from "react";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
import LoadMoreButton from "@/components/atomics/load-more-button";
import useWhitelistSelection from "@/hooks/useWhitelistSelection";
import { WhitelistEntry } from "@/types/whitelist";
import TabSwitcher from "@/components/atomics/tab-switcher";
import WhitelistTable from "@/components/atomics/whitelist-table";
import SearchInput from "@/components/atomics/search-input";
import ActionBar from "@/components/atomics/action-bar";

const mockData: WhitelistEntry[] = new Array(25).fill(0).map((_, i) => ({
  id: i + 1,
  address: `OGREe1uW78erreasfdfsuW78erreasfdffsdlL3L`,
  eligible: i < 10,
  listed: i >= 20,
}));

interface WhitelistSectionProps {
  
}

export default function WhitelistSection({

}: WhitelistSectionProps) {
  const [activeTab, setActiveTab] = useState<
    "eligible" | "requests" | "listed"
  >("eligible");
  const [search, setSearch] = useState("");
  const { whitelist, toggleSelect, selected } = useWhitelistSelection(mockData);
  const displayCount = 20;

  const filtered = whitelist
    .filter((e) => {
      if (activeTab === "eligible") return e.eligible && !e.listed;
      if (activeTab === "requests") return !e.eligible && !e.listed;
      return e.listed;
    })
    .filter((e) => e.address.includes(search));



  return (
    <CollapsibleGroup
      isEditView={false}
      editTitle={"WHITELIST"}
      viewTitle={"WHITELIST"}
      className={`${
        whitelist.length > 0 ? "pointer-events-auto" : "pointer-events-none"
      }`}
      extendedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
      collapsedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
    >
      <TabSwitcher active={activeTab} onChange={setActiveTab} />

      <div className="w-full px-[30px] pt-[10px] text-center">
        {activeTab === "eligible" && (
          <div className="flex justify-between gap-[18px]">
            <button className="flex flex-col items-center justify-center bg-primary-blue text-[20px] p-[10px] hover:opacity-80">
              <span>UPLOAD ELIGIBLE LIST</span>
            </button>
            <button className="flex flex-col items-center justify-center bg-primary-blue text-[20px] p-[10px] hover:opacity-80">
              <span>SYNC WITH REQUESTS</span>
            </button>
          </div>
        )}

        {activeTab === "requests" && (
          <ActionBar
            action="add"
            count={selected.length}
            onClick={() => alert("Added to whitelist")}
          />
        )}

        {activeTab === "listed" && (
          <>
            <p className="text-[20px] pb-[20px]">
              Total wallets whitelisted:{" "}
              {whitelist.filter((e) => e.listed).length}
            </p>
            <ActionBar
              action="remove"
              count={selected.length}
              onClick={() => alert("Removed from whitelist")}
            />
          </>
        )}

        <SearchInput className="mt-[18px] mb-[18px] bg-light-gray border-none" />
        <WhitelistTable
          whitelist={filtered}
          toggleSelect={toggleSelect}
          showCheckbox={activeTab !== "eligible"}
          showRemove={activeTab === "eligible"}
        />

        <LoadMoreButton
          isLoading={false}
          hasMore={true}
          onLoadMore={() => {}}
        />
      </div>
    </CollapsibleGroup>
  );
}
