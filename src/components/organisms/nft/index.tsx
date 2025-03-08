import * as React from "react";
import { useEffect, useState } from "react";
import { NFT } from "@/types/collectionType";
import { useNavigate, useParams } from "react-router-dom";
import { useWallet } from "@/context/WalletContext";
import ShareUrl from "@/components/atomics/share-url";
import Button from "@/components/atomics/button";
import ContractCard from "@/components/atomics/contract-card";
import { imageVideoPreloader } from "@/utils/storage";
import {
  CollectionDataCache,
  CollectionFileData,
  ItemDataType,
  ItemFileData,
} from "@/types";

interface NftProps {
  nftData: NFT;
  itemInfo: ItemDataType | null;
  nftContent: ItemFileData | null;
  collectionData: CollectionDataCache | null;
}

export default function Nft({
  nftData,
  itemInfo,
  nftContent,
  collectionData,
}: NftProps) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { walletAddress } = useWallet();

  const [collectionInfo, setCollectionInfo] =
    useState<CollectionFileData | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>();
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    setIsIOS(/iPad|iPhone|iPod/.test(userAgent));
  }, []);

  useEffect(() => {
    if (nftContent?.image) {
      imageVideoPreloader(nftContent.image)
        .then((data) => {
          setImageMimeType(data.mimeType);
          if (data.mimeType.startsWith("video/")) {
            setPreviewImage(data.frame || `${nftContent.image}?preview=true`);
          }
        })
        .catch((e) => console.log(e));
    }
  }, [nftContent]);

  useEffect(() => {
    if (isIOS && videoRef) {
      // Добавляем обработчик клика, чтобы iOS разрешил воспроизведение
      const handleClick = () => {
        videoRef.play();
      };
      videoRef.addEventListener("click", handleClick);

      return () => {
        videoRef.removeEventListener("click", handleClick);
      };
    }
  }, [isIOS, videoRef]);

  /* if (!imageMimeType) {
    return(
        <div className="min-h-[100vh] flex justify-center items-center text-[30px]">Loading...</div>
    )
  } */

  return (
    <article className="nft-container">
      <div className="w-full aspect-square relative">
        {imageMimeType?.startsWith("video/") ? (
          <>
            {!isVideoLoaded && previewImage && (
              <img
                src={previewImage}
                alt="Video Preview"
                className="w-full h-full object-cover absolute"
              />
            )}
            <video
              ref={(el) => setVideoRef(el)}
              src={nftContent?.image}
              controls
              className="w-full h-full object-cover"
              autoPlay={!isIOS}
              muted
              onLoadedData={() => setIsVideoLoaded(true)}
            />
          </>
        ) : (
          <img
            src={nftContent?.image}
            alt={nftContent?.name || "NFT Image"}
            className="w-full h-full object-cover"
          />
        )}
        <ShareUrl
          className="absolute bottom-[-49px] right-[28px] z-[1] hover:cursor-pointer"
          buttonColor="#0099FE"
          path={`nft/${id}`}
          walletAddress={walletAddress}
        />
      </div>
      {/* Остальная разметка остается неизменной */}
    </article>
  );
}