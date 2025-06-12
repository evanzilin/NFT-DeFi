import * as React from "react";
import { useEffect, useState } from "react";
import { CollectionDataCache } from "@/types/collection";
import { useWallet } from "@/context/WalletContext";
import { useCollectionStats } from "@/hooks/useCollectionStats";
import LoadingStatus from "@/components/atomics/loading-status";
import { loadingData } from "@/data/loading-data";
import HeaderSection from "@/components/molecules/mint/header-section";
import MintedSection from "@/components/molecules/mint/minted-section";
import InfoSection from "@/components/molecules/mint/info-section";
import MintSection from "@/components/molecules/mint/mint-section";
import StatsSection from "@/components/molecules/mint/stats-section";
import ModalSection from "@/components/molecules/mint/modal-section";

interface MintProps {
  collection: string | undefined;
  collectionInfo: CollectionDataCache;
}

export default function Mint({ collection, collectionInfo }: MintProps) {
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const { walletAddress } = useWallet();
  const {
    stats,
    metadata,
    itemMetadata,
    royaltyPercent,
    nftCards,
    items,
    loading,
    previewImage,
    isMinting,
    isLoadingItems,
    isMintingAllowed,
    collectionImage,
    mintNft,
    handleModalClose,
    handleLoadMore,
    handleViewToggle,
    state,
    showWalletConnectionModal,
    showSuccessMessage,
    showErrorMessage,
  } = useCollectionStats(collection, collectionInfo);

  useEffect(() => {
    const userAgent =
      navigator.userAgent || navigator.vendor || (window as any).opera;
    setIsIOS(/iPad|iPhone|iPod/.test(userAgent));
  }, []);

  if (!metadata || !itemMetadata)
    return (
      <div className="flex flex-col h-screen">
        <LoadingStatus status="loading" text={["Loading..."]} />
      </div>
    );

  return (
    <>
      {isMinting && (
        <LoadingStatus status="loading" text={loadingData[0].text} />
      )}
      <div
        className={`${
          isMinting
            ? "opacity-10 pointer-events-none"
            : "pointer-events-auto w-full"
        }`}
      >
        <HeaderSection
          walletAddress={walletAddress || ""}
          stats={stats}
          collectionImage={collectionImage || ""}
          loading={loading}
          isOwnerView={state.isOwnerView}
          handleViewToggle={handleViewToggle}
          royaltyPercent={royaltyPercent || 0}
          collection={collection || ""}
        />
        <MintSection
          isOwnerView={state.isOwnerView}
          collectionImage={collectionImage || ""}
          loading={loading}
          stats={stats}
          mintNft={mintNft}
          isMinting={isMinting}
          isMintingAllowed={isMintingAllowed}
        />

        <StatsSection stats={stats} />

        <InfoSection
          stats={stats}
          collection={collection || ""}
        />

        <MintedSection
          nftCards={nftCards}
          isLoadingItems={isLoadingItems}
          handleLoadMore={handleLoadMore}
          stats={stats}
          items={items}
          previewImage={previewImage || ""}
        />

        <ModalSection
          stats={stats}
          showWalletConnectionModal={showWalletConnectionModal}
          showSuccessMessage={showSuccessMessage}
          showErrorMessage={showErrorMessage}
          handleModalClose={handleModalClose}
        />
      </div>
    </>
  );
}
