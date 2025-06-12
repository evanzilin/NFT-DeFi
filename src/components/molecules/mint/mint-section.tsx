import React, { useState } from "react";
import { videoPack } from "@/components/utils/videoPack";
import WhitelistButton from "@/components/atomics/whitelist-button";
import MintButton from "@/components/atomics/mint-button";
import { CollectionStats, CollectionMediaLoadingState } from "@/types/collection";
import { useTonPrice } from "@/hooks/useTonPrice";

interface MintSectionProps {
  isOwnerView: boolean;
  collectionImage: string;
  loading: CollectionMediaLoadingState;
  stats: CollectionStats;
  mintNft: () => void;
  isMinting: boolean;
  isMintingAllowed: boolean;
}
const MintSection = ({
  isOwnerView,
  collectionImage,
  loading,
  stats,
  mintNft,
  isMinting,
  isMintingAllowed,
}: MintSectionProps) => {
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);
  const tonPrice = useTonPrice();
  return (
    <section className="px-[30px]">
      {!isOwnerView ? (
        <div className="w-full h-[310px] pt-[183px] flex justify-between opacity-100 transition-all duration-500 ease-in-out">
          <div className="relative w-[36%] aspect-square flex items-center justify-center">
            {collectionImage && loading.nftImage ? (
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
                collectionImage && loading.nftImage ? "h-full" : "h-auto"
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
          {/* <WhitelistButton
                className="w-[60%]"
                tonPrice={tonPrice || 0}
                price={stats.price}
                onClick={mintNft}
                isLoading={isMinting}
                isApplied={true}
              /> */}
        </div>
      ) : (
        <div className="h-[310px] flex flex-col items-center justify-center pt-[183px] opacity-100 transition-all duration-500 ease-in-out">
          <span className="text-[30px] text-[#0099FE]">EARNED</span>
          <span className="text-[40px]">{stats.earned}</span>
          <span className="text-[30px] text-[#0099FE]">TON</span>
        </div>
      )}
    </section>
  );
};

export default MintSection;
