import * as React from "react";
import { useEffect, useState } from "react";
import { fetchData } from "@/types";
import Infinity from "@/components/atomics/infinity";
import ShowIcon from "@/components/atomics/showIcon";
import HideIcon from "@/components/atomics/hideIcon";
import { CollectionStandardData } from "@/types/collection";
import { checkIpfsUrl } from "@/components/utils/checkUrl";

interface  CollectionCardType {
    onClick?: () => void;
    className: string,
    data_url?: string,
    value?: number
    totalMintCount?: number
    currentMintedCount?: number
    isEditView?: boolean
}

export default function CollectionCard({className, data_url, value, totalMintCount, currentMintedCount, onClick, isEditView }: CollectionCardType) {
    const [collectionData, setCollectionData] = useState<CollectionStandardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        if (data_url) {
            fetchData(data_url).then((data) => {
                setCollectionData(data);
            });
        }
    }, [data_url]);

    useEffect(() => {

        const validateImage = async () => {
            if (collectionData?.image) {
                setIsLoading(true);
                const isValid = await checkIpfsUrl(collectionData.image);
                
                if (isValid) {
                    setImageLoaded(true);
                    setIsLoading(false);
                }  else {
                    setImageLoaded(false);
                    setIsLoading(false);
                }
            }
        };

        validateImage();

    }, [collectionData?.image]);
    
    const formatName = (name: string) => {
        if (name.length <= 9) return name;
        return `${name.slice(0, 4)}...${name.slice(-3)}`;
    };



    return (
        <div className={`relative ${className}`} onClick={onClick}>
            <div className="w-full aspect-square">
                {isLoading ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-[24px] line-height-20 bg-[#525252]">
                        <p>LOADING</p>
                        <p>MEDIA</p>
                    </div>
                ) : imageLoaded ? (
                    <img src={collectionData?.image} />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#525252]">
                    </div>
                )}
            </div>
            <h1 className='font-silkscreen text-[20px] text-black'>{formatName(collectionData?.name || name || '')}</h1>
            <p className='font-silkscreen text-[20px] --bold text-[#0099FE]'>{value} TON</p>
            <p className='flex items-center text-[16px] text-black'>
                <span className="text-black">{currentMintedCount}/</span>
                <span className="text-black">
                    {
                        totalMintCount ===0 ? <Infinity className="w-[18px] h-[18px]" color="#000000" /> : totalMintCount
                    }
                </span>
            </p>
            {isEditView && (
                <div className="absolute top-0 right-0 bg-black p-2">
                    <ShowIcon className="w-[28px] h-[22px]" onClick={() => {}} />
                </div>
            )}
        </div>
    )
}