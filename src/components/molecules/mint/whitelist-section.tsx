import * as React from "react";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
import TabSwitcher from "@/components/atomics/tab-switcher";
import WhitelistEligible from "../white-list/eligible";
import WhitelistManager from "../white-list/whitelist-manager";
import MotionModal from "@/components/atomics/motion-modal";
import WhitelistAddSuccessMessage from "@/components/atomics/whitelist-add-success-message";
import WhitelistRemoveSuccessMessage from "@/components/atomics/whitelist-remove-success-message";
import {  WalletListItem } from "@/services/backend";

interface UseOwnerWhitelistProps {
  isLoading: boolean;
  whitelistItems: WalletListItem[];
  requestItems: WalletListItem[];
  listedItems: WalletListItem[];
  manageWhitelist: (wallets: string[], isAdd: boolean) => void;
  showAddSuccessModal: boolean;
  showRemoveSuccessModal: boolean;
  lastProcessedWallets: string[];
  closeAddSuccessModal: () => void;
  closeRemoveSuccessModal: () => void;
  loadMoreRequests: (offset: number) => Promise<number>;
  loadMoreListed: (offset: number) => Promise<number>;
  refreshWhitelistData: (page?: number) => Promise<void>;
  fetchWhitelistData: (whitelisted?: boolean, limit?: number, offset?: number) => Promise<WalletListItem[]>;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

interface WhitelistSectionProps {
  collection: string;
  ownerWhitelist: UseOwnerWhitelistProps;
}

export default function WhitelistSection({
  collection,
  ownerWhitelist,
}: WhitelistSectionProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const getInitialTab = (): "eligible" | "requests" | "listed" => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "requests" || tabParam === "listed" || tabParam === "eligible") {
      return tabParam;
    }
    return "eligible";
  };
  
  const [activeTab, setActiveTab] = useState<"eligible" | "requests" | "listed">(getInitialTab());
  const [currentPage, setCurrentPage] = useState<number>(parseInt(searchParams.get("page") || "1"));
  const [requestsSelectedWallets, setRequestsSelectedWallets] = useState<Set<string>>(new Set());
  const [listedSelectedWallets, setListedSelectedWallets] = useState<Set<string>>(new Set());
  const [eligibleItems, setEligibleItems] = useState<WalletListItem[]>([]);

  const { 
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
    searchTerm,
    setSearchTerm,
  } = ownerWhitelist;
  console.log(requestItems, "whitelistItems");

  useEffect(() => {
    const requestWallets = requestItems.map(item => item.wallet);
    const listedWallets = listedItems.map(item => item.wallet);
    
    setRequestsSelectedWallets(prev => {
      const validSelections = Array.from(prev).filter(wallet => 
        requestWallets.includes(wallet)
      );
      return new Set(validSelections);
    });

    setListedSelectedWallets(prev => {
      const validSelections = Array.from(prev).filter(wallet => 
        listedWallets.includes(wallet)
      );
      return new Set(validSelections);
    });
  }, [requestItems, listedItems]);

  useEffect(() => {
    if (showAddSuccessModal) {
      handleTabChange("listed");
      setRequestsSelectedWallets(new Set());
    }
  }, [showAddSuccessModal]);

  useEffect(() => {
    if (showRemoveSuccessModal) {
      handleTabChange("requests");
      setListedSelectedWallets(new Set());
    }
  }, [showRemoveSuccessModal]);

  useEffect(() => {
    const urlTab = getInitialTab();
    const urlPage = parseInt(searchParams.get("page") || "1");
    
    if (urlTab !== activeTab) {
      setActiveTab(urlTab);
    }
    if (urlPage !== currentPage) {
      setCurrentPage(urlPage);
    }
  }, [searchParams]);

  const handleEligibleItemsChange = (items: WalletListItem[]) => {
    setEligibleItems(items);
  };

  const updateURL = (tab: string, page: number = 1) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("tab", tab);
    newSearchParams.set("page", page.toString());
    if (page > 1) {
      newSearchParams.set("offset", ((page - 1) * 50).toString());
    } else {
      newSearchParams.delete("offset");
    }
    setSearchParams(newSearchParams);
  };

  const handleTabChange = (tab: "eligible" | "requests" | "listed") => {
    setActiveTab(tab);
    setCurrentPage(1);
    updateURL(tab, 1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateURL(activeTab, page);
  };

  const handleSyncWithRequests = (eligibleWallets: string[]) => {
    const matchingWallets = requestItems
      .filter(item => eligibleWallets.includes(item.wallet))
      .map(item => item.wallet);
    
    setRequestsSelectedWallets(new Set(matchingWallets));
    handleTabChange("requests");
  };

  return (
    <>
      <CollapsibleGroup
        isEditView={false}
        editTitle={"WHITELIST"}
        viewTitle={"WHITELIST"}
        extendedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
        collapsedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
      >
        <TabSwitcher active={activeTab} onChange={handleTabChange} />

        {activeTab === "eligible" && (
          <WhitelistEligible
            whiteListItems={eligibleItems}
            activeTab={activeTab}
            onSyncWithRequests={handleSyncWithRequests}
            onEligibleItemsChange={handleEligibleItemsChange}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
        {activeTab === "requests" && (
          <WhitelistManager
            whiteListItems={requestItems}
            activeTab={activeTab}
            mode="add"
            onWhitelistAction={manageWhitelist}
            preSelectedWallets={requestsSelectedWallets}
            onSelectionChange={setRequestsSelectedWallets}
            loadMoreData={loadMoreRequests}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onSearchChange={setSearchTerm}
          />
        )}

        {activeTab === "listed" && (
          <WhitelistManager
            whiteListItems={listedItems}
            activeTab={activeTab}
            mode="remove"
            onWhitelistAction={manageWhitelist}
            preSelectedWallets={listedSelectedWallets}
            onSelectionChange={setListedSelectedWallets}
            showTotalCount={true}
            loadMoreData={loadMoreListed}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onSearchChange={setSearchTerm}
          />
        )}
      </CollapsibleGroup>

      <MotionModal isOpen={showAddSuccessModal}>
        <WhitelistAddSuccessMessage
          className="w-full bg-black"
          walletAddress={lastProcessedWallets[0] || ""}
          walletCount={lastProcessedWallets.length}
          onClose={closeAddSuccessModal}
          onClick={closeAddSuccessModal}
        />
      </MotionModal>

      <MotionModal isOpen={showRemoveSuccessModal}>
        <WhitelistRemoveSuccessMessage
          className="w-full bg-black"
          walletAddress={lastProcessedWallets[0] || ""}
          walletCount={lastProcessedWallets.length}
          onClose={closeRemoveSuccessModal}
          onClick={closeRemoveSuccessModal}
        />
      </MotionModal>
    </>
  );
}
