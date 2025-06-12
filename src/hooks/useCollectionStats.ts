import { useCallback, useEffect, useMemo, useState } from "react";
import { generateBlackSquare } from "@/utils/storage";
import { useTonPrice } from "@/hooks/useTonPrice";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";
import { backend } from "@/services/backend";
import { useWallet } from "@/context/WalletContext";
import { useTonConnect } from "@/hooks/useTonConnect";
import { useCollectionContract } from "@/hooks/useCollectionContract";
import { useSnackbar } from "notistack";
import {
  CollectionDataCache,
  CollectionStats,
  ItemInCollection,
  NftCard,
} from "@/types/collection";
import { useSearchParams } from "react-router-dom";

export function useCollectionStats(
  collection?: string,
  collectionInfo?: CollectionDataCache
) {
  const defaultNftImageUrl = generateBlackSquare(128, 128, false) as string;
  const snackbar = useSnackbar();
  const [params] = useSearchParams();
  const collectionImage = params.get("image");
  const { fetchBalance } = useTonConnect();
  const { metadata, itemMetadata, loading } = useCollectionMetadata(
    collectionInfo?.data_url,
    collectionInfo?.item_data_url
  );
  const [previewImage, setPreviewImage] = useState<string>(defaultNftImageUrl);
  const [isMinting, setIsMinting] = useState(false);
  const { isConnected } = useWallet();
  const [showWalletConnectionModal, setShowWalletConnectionModal] =
    useState(false);

  const INITIAL_DISPLAY_COUNT = 8;
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const { mint } = useCollectionContract();
  const [items, setItems] = useState<ItemInCollection[]>([]);

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);

  const [showStarVote, setShowStarVote] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [royaltyPercent, setRoyaltyPercent] = useState<number | null>(null);

  const [state, setState] = useState({
    displayCount: INITIAL_DISPLAY_COUNT,
    isLoading: false,
    isOwnerView: false,
  });

  useEffect(() => {
    if (!collection) return;
    const fetchRoyalty = async () => {
      const royaltyParams = await backend.getCollectionRoyaltyParams(
        collection
      );
      setRoyaltyPercent(
        ((royaltyParams?.numerator ?? 0) / (royaltyParams?.denominator ?? 1)) *
          100
      );
    };

    fetchRoyalty();
    fetchItems();
  }, [collection]);

  useEffect(() => {
    if (isConnected) {
      setShowWalletConnectionModal(false);
    }
  }, [isConnected]);

  const fetchItems = async () => {
    setIsLoadingItems(true);
    try {
      const newItems = await backend.getItemsInCollection({
        collectionAddress: collection!,
        page: currentPage,
        perPage: INITIAL_DISPLAY_COUNT,
      });
      setItems((prevItems) => [...prevItems, ...newItems]);
      setCurrentPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error loading items:", error);
    } finally {
      setIsLoadingItems(false);
    }
  };

  const stats = useMemo<CollectionStats>(
    () => ({
      name: metadata?.name || "",
      description: metadata?.description || "",
      background: metadata?.cover_image || "",
      image: metadata?.image || "",
      nft_image: itemMetadata?.image || "",
      nft_image_type: itemMetadata?.content_type,
      nft_image_content: itemMetadata?.content_url,
      minted_nfts: collectionInfo?.next_item_index || 0,
      contract_address: collectionInfo?.address || "",
      owner_address: collectionInfo?.owner || "",
      nextItemAddress: collectionInfo?.next_item_address || "",
      total: collectionInfo?.mint_limit || 0,
      price: (collectionInfo?.price || 0) / 1e9,
      earned:
        (collectionInfo?.next_item_index || 0) *
        ((collectionInfo?.price || 0) / 1e9),
      available: Math.max(
        0,
        (collectionInfo?.mint_limit || 0) > 0
          ? (collectionInfo?.mint_limit || 0) -
              (collectionInfo?.next_item_index || 0)
          : 0
      ),
      mint_limit: collectionInfo?.mint_limit || 0,
      mint_time_limit: collectionInfo?.mint_time_limit || 0,
      is_sbt: collectionInfo?.is_sbt ?? true,
      enable_whitelist: collectionInfo?.enable_whitelist || false,
    }),
    [metadata, itemMetadata, collectionInfo]
  );

  useEffect(() => {
    setPreviewImage(stats.nft_image);
  }, [stats.nft_image]);

  const isMintingAllowed = useMemo(() => {
    if (stats.mint_limit && !stats.available) return false;
    if (!stats.mint_time_limit) return true;
    const currentTime = Math.round(Date.now());
    return stats.mint_time_limit > currentTime;
  }, [stats.mint_time_limit, stats.available]);

  const mintNft = async () => {
    if (!collection) return;
    if (!isConnected) {
      snackbar.enqueueSnackbar("Please connect your wallet first", {
        variant: "error",
        autoHideDuration: 1000,
      });
      setShowWalletConnectionModal(true);
      return;
    }

    try {
      const balance = await fetchBalance();
      if (!balance || Number(balance) < stats.price) {
        snackbar.enqueueSnackbar("Insufficient balance", {
          variant: "error",
          autoHideDuration: 1000,
        });
        return;
      }
      const result = await mint(collection);
      setIsMinting(true);
      if (result && collectionInfo?.next_item_address) {
        const MAX_ATTEMPTS = 24;
        let attempts = 0;
        while (attempts < MAX_ATTEMPTS) {
          const isDeployed = await backend.getDeployStatus(
            collectionInfo?.next_item_address
          );
          if (isDeployed) {
            setIsMinting(false);
            setShowSuccessMessage(true);
            return;
          }
          await new Promise((res) => setTimeout(res, 5000));
          attempts++;
        }
        throw new Error("Deployment timeout after 2 minutes!");
      }
      throw new Error("Minting failed");
    } catch (error: any) {
      setIsMinting(false);
      setShowErrorMessage(true);
      setErrorMessage(error?.message || "Transaction error");
    }
  };

  const handleModalClose = () => {
    setShowWalletConnectionModal(false);
    setShowSuccessMessage(false);
    setShowErrorMessage(false);
    setShowStarVote(false);
  };

  const handleLoadMore = useCallback(() => {
    fetchItems();
  }, [collection, currentPage]);

  const handleViewToggle = useCallback(() => {
    setState((prev) => ({ ...prev, isOwnerView: !prev.isOwnerView }));
  }, []);

  const nftCards = useMemo<NftCard[]>(() => {
    return items.map((item, index) => ({
      id: `#${item.index}`,
      image: itemMetadata?.image || "",
      name: `${metadata?.name || ""} #${item.index}`,
      mintedAddress: item.address,
    }));
  }, [items, itemMetadata, metadata]);

  return {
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
  };
}
