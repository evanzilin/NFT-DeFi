import React from "react";
import { OwnerNftData } from "@/types";
import { useEffect, useState } from "react";
import { fetchData, CollectionDataCache } from "@/types/collection";
import { backend } from "@/services/backend";
interface NFTMetadata {
    name: string;
    description: string;
    image: string;
}

interface OwnerNFTCardProps {
    className?: string;
    item: OwnerNftData;
    delay?: number;
}


const OwnerNFTCard = ({ className, item }: OwnerNFTCardProps) => {
    const [metadata, setMetadata] = useState<NFTMetadata | null>(null);
    const [collection, setCollection] = useState<any | null>(null);
    const [price, setPrice] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
    
        const getCollectionDataWithRetry = async (collection: string, retries = 3) => {
            for (let i = 0; i < retries; i++) {
                try {
                    const data = await backend.getCollectionData(collection);
                    return data;
                } catch (error) {
                    if (i === retries - 1) throw error;
                    // Wait for 1 second before retrying
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
            }
        };

        const fetchNFTData = async () => {
            setIsLoading(true);
            try {
                const collectionData = await getCollectionDataWithRetry(item.collection);
                const metadataData = await fetchData(item.data_url);

                if (collectionData) {
                    const collectionMetadata = await fetchData(collectionData.data_url);
                    setCollection(collectionMetadata);
                    setPrice(collectionData.price);
                }
                
                setMetadata(metadataData);
            } catch (error) {
                console.error('Error fetching NFT data:', error);
                // Optionally set some error state here if you want to show error UI
            } finally {
                setIsLoading(false);
            }
        };

        fetchNFTData();
    }, [item]);


    return (
        <div className={`${className} flex flex-col items-center justify-center`}>
            {isLoading ? (
                <div className="w-full aspect-square flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#0099FE]"></div>
                </div>
            ) : (
                <>
                    <img src={metadata?.image || ''} className="w-full aspect-square" />
                    <div className="flex flex-col w-full">
                        <div className="flex justify-between">
                            {collection?.name && collection.name.length > 7 ? (
                                <>
                                    <p className="text-[12px] w-[calc(100%-10px)] truncate">{collection.name.slice(0, -3)}</p>
                                    <p className="text-[12px]">{collection.name.slice(-3)}</p>
                                </>
                            ) : (
                                <p className="text-[12px]">{collection?.name}</p>
                            )}
                        </div>
                        <p className="text-[12px]">#{item.index_in_collection}</p>
                        <p className="text-[10px]">MINTED FOR:</p>
                        <div className="flex justify-between font-spline-sans-mono text-[#0099FE] text-[10px] ">
                            {price ? (price / 1000000000) + ' TON' : '0 TON'}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default OwnerNFTCard;