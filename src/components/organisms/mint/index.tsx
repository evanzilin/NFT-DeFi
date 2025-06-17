import * as React from "react";
import PictureAvatar from "@/components/molecules/mint/picture-avatar";
import MintButton from "@/components/molecules/mint/mint-button";
import ContractCard from "@/components/atomics/contract-card";
import NFTCard from "@/components/atomics/nft-card";
import OwnerView from "@/components/atomics/owner-view";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CollectionDataCache, ItemFileData } from "@/types";
import { useCollectionContract } from "@/hooks/useCollectionContract";
import { useMemo } from "react";
import clsx from "clsx";
import { useState, useEffect } from "react";
import MotionModal from "@/components/atomics/motion-modal";
import NftSuccessMessage from "@/components/atomics/nft-success-message";
import NftErrorMessage from "@/components/atomics/nft-error-message";
import { backend } from "@/services/backend";
import { useSnackbar } from "notistack";
import { useWallet } from "@/context/WalletContext";
import ShareUrl from "@/components/atomics/share-url";
import LoadMoreButton from "@/components/atomics/load-more-button";
import StarVote from "@/components/atomics/star-vote";
import Star from "@/components/atomics/star";
import { generateBlackSquare } from "@/utils/storage";
import { GetgemsIcon } from "@/components/atomics/getgems-icon";
import { useTonConnect } from "@/hooks/useTonConnect";
import { useTonConnectUI } from "@tonconnect/ui-react";
import ConnectWalletModal from "@/components/atomics/connect-wallet-modal";
import { isSystemIOS } from "@/utils/common";
import LoadingStatus from "@/components/atomics/loading-status";
import { loadingData } from "@/data/loading-data";
import { linkify } from "@/components/utils/linkify";
import { videoPack } from "@/components/utils/videoPack";
import { useTonPrice } from "@/hooks/useTonPrice";
import { useCollectionMetadata } from "@/hooks/useCollectionMetadata";

interface MintProps {
  collection: string | undefined;
  collectionInfo: CollectionDataCache;
  // collectionMasterInfo: CollectionMasterStandardData;
}

interface ItemInCollection {
  address: string;
  index: number;
}

const INITIAL_DISPLAY_COUNT = 8;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Mint({ collection, collectionInfo }: MintProps) {
  const defaultNftImageUrl = generateBlackSquare(128, 128, false) as string;
  const navigate = useNavigate();
  const snackbar = useSnackbar();
  const tonPrice = useTonPrice();
  const { metadata, itemMetadata, loading } = useCollectionMetadata(
    collectionInfo?.data_url,
    collectionInfo?.item_data_url
  );


  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [showStarVote, setShowStarVote] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [isMinting, setIsMinting] = useState(false);
  const { walletAddress, isConnected } = useWallet();
  const { mint } = useCollectionContract();
  const [items, setItems] = useState<ItemInCollection[]>([]);
  const [royaltyPercent, setRoyaltyPercent] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>(defaultNftImageUrl);
  const { fetchBalance } = useTonConnect();
  const [tonConnectUI] = useTonConnectUI();
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);
  const [showWalletConnectionModal, setShowWalletConnectionModal] =
    useState(false);

  const handleConnectWallet = async () => {
    try {
      await tonConnectUI.openModal();
    } catch (error) {
      console.error("Failed to open wallet connection modal:", error);
    }
  };

  useEffect(() => {
    const userAgent =
      navigator.userAgent || navigator.vendor || (window as any).opera;
    setIsIOS(/iPad|iPhone|iPod/.test(userAgent));
  }, []);

  useEffect(() => {
    if (collection) {
      loadItems();
      loadRoyaltyParams();
    }
  }, [collection]);

  const loadItems = async () => {
    if (!collection) return;

    setIsLoadingItems(true);
    try {
      const newItems = await backend.getItemsInCollection({
        collectionAddress: collection,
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

  const loadRoyaltyParams = async () => {
    if (!collection) return;
    const royaltyParams = await backend.getCollectionRoyaltyParams(collection);
    setRoyaltyPercent(
      ((royaltyParams?.numerator ?? 0) / (royaltyParams?.denominator ?? 1)) *
        100
    );
  };

  const [state, setState] = React.useState({
    displayCount: INITIAL_DISPLAY_COUNT,
    isLoading: false,
    isOwnerView: false,
  });

  const stats = useMemo(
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
      price: (collectionInfo?.price || 0) / 1000000000,
      earned:
        (collectionInfo?.next_item_index || 0) *
        ((collectionInfo?.price || 0) / 1000000000),
      available: Math.max(
        0,
        (collectionInfo?.mint_limit || 0) > 0
          ? (collectionInfo?.mint_limit || 0) -
            (collectionInfo?.next_item_index || 0)
          : 0
      ),
      mint_limit: collectionInfo?.mint_limit || 0,
      mint_time_limit: collectionInfo?.mint_time_limit || 0,
      is_sbt: collectionInfo?.is_sbt || false, // false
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
    if (!collection) {
      console.error("Collection is undefined");
      return;
    }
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
      if (result) {
        const MAX_ATTEMPTS = 24;
        let attempts = 0;
        if (collectionInfo?.next_item_address) {
          while (attempts < MAX_ATTEMPTS) {
            const isDeployed = await backend.getDeployStatus(
              collectionInfo?.next_item_address
            );
            if (isDeployed) {
              setIsMinting(false);
              setShowSuccessMessage(true);
              return;
            }
            await sleep(5000);
            attempts++;
          }
        }
        setIsMinting(false);
        setShowErrorMessage(true);
        setErrorMessage("Deployment timeout after 2 minutes!");
      } else {
        setShowErrorMessage(true);
        setIsMinting(false);
      }
    } catch (error) {
      setIsMinting(false);
      snackbar.enqueueSnackbar("Transaction was cancelled by the user.", {
        variant: "error",
        autoHideDuration: 1000,
      });
      setErrorMessage("Transaction was cancelled.");
      setShowErrorMessage(true);
    } finally {
      setIsMinting(false);
    }
  };

  const formatUTCDate = (timestamp: number) => {
    if (!timestamp) return "No time limit";
    const date = new Date(timestamp);
    return (
      date
        .toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        })
        .replace(",", "") + " (UTC)"
    );
  };

  const handleLoadMore = React.useCallback(() => {
    loadItems();
  }, [collection, currentPage]);

  const handleViewToggle = React.useCallback(() => {
    setState((prev) => ({ ...prev, isOwnerView: !prev.isOwnerView }));
  }, []);

  const displayedNFTs = useMemo(() => {
    return items.map((item, index) => ({
      id: `#${item.index}`,
      image: itemMetadata?.image || "",
      name: `${metadata?.name || ""} #${item.index}`,
      mintedAddress: item.address,
    }));
  }, [items, itemMetadata, metadata]);

/* if(!loading.loaded) return (
  <div className="flex flex-col h-screen">
    <LoadingStatus status="loading" text={['Loading...']} />
  </div>
); */


  return (
    <>
      {isMinting && (
        <LoadingStatus
          status={loadingData[0].status}
          text={loadingData[0].text}
        />
      )}
      <div
        className={`${
          isMinting
            ? "opacity-10 pointer-events-none"
            : "pointer-events-auto w-full"
        }`}
      >
        {walletAddress === stats.owner_address && (
          <OwnerView
            isOwnerView={state.isOwnerView}
            handleViewToggle={handleViewToggle}
          />
        )}

        <div className="relative w-full custom-aspect-430-180">
          { loading.background ? (
            <div className="relative w-full h-full bg-[#525252]">
              <img src="/assets/ipfs-background-uploading.png" />
              <div className="absolute top-[34px] w-full h-full flex flex-col line-height-25 items-center text-[24px]">
                <span>LOADING...</span>
                <span>Awaiting IPFS data.</span>
              </div>
            </div>
          ) : (
            <img src={stats.background} className="object-contain" />
          )}
          <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
            <PictureAvatar
              className="w-[150px]"
              image={stats.image}
              isLoading={loading.image}
            />
            <div className="text-[32px]">
              <span
                className={`${
                  stats.name.length > 14 ? "text-[18px]" : ""
                } max-w-[340px]`}
              >
                {stats.name}
              </span>
            </div>
            <div className="text-[24px] text-[#6D6D6D]">
              <span>ROYALTY: {royaltyPercent}%</span>
            </div>
          </div>
          {/* <div 
            className="absolute bottom-[-49px] left-[20px] z-[1] hover:cursor-pointer flex gap-[10px] items-center justify-center"
            onClick={() => setShowStarVote(true)}
          >
            <Star />
            <span className="text-[14px]">100k</span>
          </div> */}
          <ShareUrl
            className={`absolute bottom-[-49px] right-[28px] z-[1] hover:cursor-pointer`}
            buttonColor="#0099FE"
            path={`collection/${collection}`}
            walletAddress={walletAddress}
          />
        </div>
        <div className="relative">
          <MotionModal isOpen={showWalletConnectionModal}>
            <ConnectWalletModal
              onClose={() => setShowWalletConnectionModal(false)}
              onClick={() => setShowWalletConnectionModal(false)}
              onConnect={handleConnectWallet}
            />
          </MotionModal>
          <MotionModal isOpen={showSuccessMessage}>
            <NftSuccessMessage
              className="w-full bg-black"
              avatar={stats.nft_image}
              videoUrl={stats.nft_image_content || ""}
              mimeType={stats.nft_image_type || ""}
              isSBT={stats.is_sbt}
              index={stats.minted_nfts}
              collectionName={stats.name}
              onClose={() => setShowSuccessMessage(false)}
              onClick={() => {
                navigate(`/nft/${stats.nextItemAddress}`);
              }}
            />
          </MotionModal>
          <MotionModal isOpen={showErrorMessage}>
            <NftErrorMessage
              className="w-full bg-black"
              avatar={stats.image}
              videoUrl={stats.nft_image_content || ""}
              mimeType={stats.nft_image_type || ""}
              isSBT={stats.is_sbt}
              index={stats.minted_nfts}
              collectionName={stats.name}
              errorMessage="Error message"
              onClose={() => setShowErrorMessage(false)}
              onClick={() => setShowErrorMessage(false)}
            />
          </MotionModal>
          <MotionModal isOpen={showStarVote}>
            <StarVote
              onClick={() => setShowStarVote(false)}
              onClose={() => setShowStarVote(false)}
            />
          </MotionModal>
        </div>

        <div className="px-[30px]">
          {!state.isOwnerView ? (
            <div className="w-full h-[310px] pt-[183px] flex justify-between opacity-100 transition-all duration-500 ease-in-out">
              <div className="relative w-[36%] aspect-square flex items-center justify-center">
                {loading.nftImage ? (
                  <div className="w-full h-full flex flex-col line-height-25 items-center justify-center text-[22px] bg-[#525252]">
                    <span>LOADING</span>
                    <span>MEDIA</span>
                  </div>
                ) : (!stats.nft_image_type ||
                    stats.nft_image_type === "video/mp4") &&
                  stats.nft_image_content ? (
                  videoPack(isIOS, stats.nft_image_content, setIsVideoLoaded)
                ) : (
                  <img src={stats.nft_image} className="object-contain" />
                )}
                <div
                  className={`${
                    loading.nftImage ? "h-full" : "h-auto"
                  } absolute w-[calc(100%+1px)]  aspect-square z-[4] top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]`}
                >
                  <img src="/assets/avatar-bg.png" alt="avatar" />
                </div>
              </div>
              <MintButton
                className="w-[60%]"
                isSbt={stats.is_sbt}
                tonPrice={tonPrice || 0}
                price={stats.price}
                onClick={mintNft}
                isLoading={isMinting}
                isDisabled={!isMintingAllowed}
              />
            </div>
          ) : (
            <div className="h-[310px] flex flex-col items-center justify-center pt-[183px] opacity-100 transition-all duration-500 ease-in-out">
              <span className="text-[30px] text-[#0099FE]">EARNED</span>
              <span className="text-[40px]">{stats.earned}</span>
              <span className="text-[30px] text-[#0099FE]">TON</span>
            </div>
          )}

          <div className="flex justify-center gap-[10px] pt-[30px]">
            <div className="flex flex-col items-center justify-center">
              <span className="text-[24px] text-[#0099FE]">TOTAL</span>
              {stats.total === 0 ? (
                <div className="flex items-center justify-center pt-[14px] pb-[10px]">
                  <img
                    src="/assets/infinity.svg"
                    alt="infinity"
                    className="h-[24px]"
                  />
                </div>
              ) : (
                <span className="text-[32px]">{Math.max(stats.mint_limit, stats.minted_nfts)}</span>
              )}
              <span className="text-[20px] text-[#0099FE]">
                {stats.is_sbt ? "SBT" : "NFT"}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-[24px] text-[#0099FE]">MINTED</span>
              <span className="text-[32px]">{stats.minted_nfts}</span>
              <span className="text-[20px] text-[#0099FE]">
                {stats.is_sbt ? "SBT" : "NFT"}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-[24px] text-[#0099FE]">OFFER</span>
              {!stats.mint_limit && stats.available === 0 ? (
                <div className="flex items-center justify-center pt-[14px] pb-[10px]">
                  <img
                    src="/assets/infinity.svg"
                    alt="infinity"
                    className="h-[24px]"
                  />
                </div>
              ) : (
                <span className="text-[32px]">{stats.available}</span>
              )}
              <span className="text-[20px] text-[#0099FE]">
                {stats.is_sbt ? "SBT" : "NFT"}
              </span>
            </div>
          </div>

          {stats.mint_time_limit !== 0 && (
            <div className="flex flex-col items-center justify-center">
              <span className="text-[20px] text-red-500">!TIME LIMIT:</span>
              <span className="text-[20px]">
                {formatUTCDate(stats.mint_time_limit)}
              </span>
            </div>
          )}

          <ContractCard
            className="w-full pt-[10px] pb-[10px]"
            length={8}
            text="CONTRACT"
            address={stats.contract_address}
            onClick={() => {}}
          />
          <ContractCard
            className="w-full py-[10px]"
            length={8}
            text="OWNER"
            address={stats.owner_address}
            onClick={() => {
              navigate(`/owner/${stats.owner_address}`);
            }}
          />

          <div className="flex flex-col">
            <span className="text-[24px]">DESCRIPTION:</span>
            <p className="font-spline-sans-mono text-[13px] text-[#757575]">
              {linkify(stats.description)}
            </p>
          </div>
          <div className="pt-[20px] pb-[23px] flex pr-[1px] gap-[10px] items-center">
            <GetgemsIcon className="w-[24px] h-[24px]" key="getgems" />
            <a
              href={`https://getgems.io/collection/${collection}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[18px] underline"
            >
              WATCH ON GETGEMS
            </a>
          </div>
        </div>

        <div className="w-full bg-white pt-[20px] pb-[20px] px-[30px]">
          <div className="pb-[23px]">
            <span className="text-[30px] text-black">ALREADY CREATED</span>
          </div>
          <div className="w-full grid grid-cols-4 gap-[10px] transition-all duration-500 ease-in-out">
            {displayedNFTs.map((item, index) => (
              <NFTCard
                key={`nft-${item.id}-${index}`}
                className={clsx(
                  "w-full flex-shrink-0 transition-all duration-300 ease-in-out",
                  isLoadingItems && "animate-pulse opacity-60",
                  !isLoadingItems && "opacity-100"
                )}
                onClick={() => {
                  navigate(`/nft/${item.mintedAddress}`);
                }}
                {...item}
                image={previewImage}
              />
            ))}
          </div>
          {stats.minted_nfts > items.length && (
            <LoadMoreButton
              isLoading={isLoadingItems}
              hasMore={items.length < stats.minted_nfts}
              onLoadMore={handleLoadMore}
            />
          )}
        </div>
      </div>
    </>
  );
}
