import * as React from "react";
import { nftData } from "@/data/nft-data";
import OwnerNFTCard from "@/components/atomics/owner-nft-card";
import { useNavigate } from "react-router-dom";
import { NftType } from "@/types/collectionType";

interface OwnerNftType {
    collectionData: any[];
}

export default function OwnerNft({ collectionData }: OwnerNftType) {
    const navigate = useNavigate();
    const [displayCount, setDisplayCount] = React.useState(8);
    const [isLoading, setIsLoading] = React.useState(false);
    const [processedNFTs, setProcessedNFTs] = React.useState<NftType[]>([]);

    React.useEffect(() => {
        const processCollections = async () => {
            const nfts: NftType[] = [];
            
            for (const collection of collectionData) {
                if (collection.next_item_index === 0) continue;
                
                const response = await fetch(`${collection.item_data_url}`);
                const nftData = await response.json();
                for (let i = 0; i < collection.next_item_index; i++) {
                    try {
                        nfts.push({
                            ...nftData,
                            id: i,
                            price: collection.price/1000000000 || 0,
                            ownerAddress: ''
                        });
                    } catch (error) {
                        console.error(`Error fetching NFT data: ${error}`);
                    }
                }
            }
            setProcessedNFTs(nfts);
        };

        processCollections();
    }, [collectionData]);

    const handleLoadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            if (displayCount >= processedNFTs.length) {
                setDisplayCount(8);
            } else {
                setDisplayCount(prev => Math.min(prev + 4, processedNFTs.length));
            }
            setIsLoading(false);
        }, 300);
    };

    return (
      <div className="w-full pt-[20px] pb-[20px] px-[30px]">
            <div className="pb-[23px]">
                <span className="text-[30px] text-black">ALREADY CREATED</span>
            </div>
            <div className="w-full grid grid-cols-4 gap-[18px] transition-all duration-500 ease-in-out">
                {processedNFTs.slice(0, displayCount).map((item, index) => (
                    <OwnerNFTCard 
                        key={index}
                        className={`w-full flex-shrink-0 transition-all duration-300 ease-in-out ${
                            isLoading ? 'animate-pulse opacity-60' : 'opacity-100'
                        }`}
                        image={item.image}
                        name={item.name}
                        id={item.id}
                        price={item.price}
                        ownerAddress={item.ownerAddress}
                    />
                ))}
            </div>
            <div 
                className={`pt-[17px] flex justify-center flex-col items-center cursor-pointer ${
                    isLoading ? 'animate-bounce' : 'hover:scale-105'
                } transition-all duration-300`}
                onClick={handleLoadMore}
            >
                <div className="w-[19px] h-[19px]">
                    <img 
                        src="/assets/direction.svg" 
                        className={`transition-all duration-300 ${
                            isLoading ? 'animate-spin rotate-90' : 
                            displayCount >= processedNFTs.length ? 'rotate-[270deg]' : 'rotate-90'
                        }`} 
                    />
                </div>
                <span className="text-[#0099FE] text-[24px]">
                    {isLoading ? 'LOADING...' : displayCount >= processedNFTs.length ? 'SHOW LESS' : 'LOAD MORE'}
                </span>
            </div>
            
         </div>

    )
}