import * as React from "react";
import PictureAvatar from "@/components/molecules/mint/picture-avatar";
import MintButton from "@/components/molecules/mint/mint-button";
import ContractCard from "@/components/atomics/contract-card";
import Direction from "@/components/atomics/direction";
import { nftData } from "@/data/nft-data";
import NFTCard from "@/components/atomics/nft-card";
import OwnerView from "@/components/atomics/owner-view";
import { useNavigate } from "react-router-dom";
import { CollectionDataCache, CollectionFileData, ItemFileData } from "@/types";
import { useCollectionContract } from "@/hooks/useCollectionContract";
import { useMemo } from "react";
import clsx from "clsx";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import MotionModal from "@/components/atomics/motion-modal";
import NftSuccessMessage from "@/components/atomics/nft-success-message";   
import NftErrorMessage from "@/components/atomics/nft-error-message";
interface MintProps {
    collection: string | undefined,
    collectionInfo: CollectionDataCache;
    // collectionMasterInfo: CollectionMasterStandardData;
  }

// Constants for better maintainability
const INITIAL_DISPLAY_COUNT = 20;
const LOAD_MORE_INCREMENT = 4;
const LOADING_DELAY = 300;

export default function Mint({collection, collectionInfo }: MintProps) {
    const navigate = useNavigate();
    console.log(collectionInfo, 'collectionInfo');
    const [showSuccessMessage, setShowSuccessMessage] = React.useState(false);
    const [showErrorMessage, setShowErrorMessage] = React.useState(false);
    const [metadata, setMetadata] = React.useState<CollectionFileData | null>(null);
    const [itemMetadata, setItemMetadata] = React.useState<ItemFileData | null>(null);

    const fetchMetadata = async (collectionUrl: string, itemUrl: string) => {
        try {
            const collectionResponse = await fetch(collectionUrl);
            const collectionData = await collectionResponse.json();
            setMetadata(collectionData);

            const itemResponse = await fetch(itemUrl);
            const itemData = await itemResponse.json();
            setItemMetadata(itemData);
            console.log(itemData, 'itemData', collectionData);
        } catch (error) {
            console.error('Error fetching metadata:', error);
        }
    };

    // Add useEffect to fetch metadata when component mounts
    useEffect(() => {
        if (collectionInfo?.data_url && collectionInfo?.item_data_url) {
            fetchMetadata(collectionInfo.data_url, collectionInfo.item_data_url);
        }
    }, [collectionInfo?.data_url, collectionInfo?.item_data_url]);
    
    const { mint } = useCollectionContract();
    
    const mintNft = async () => {
        if (!collection) {
            console.error('Collection is undefined');
            return;
        }
        try {
            const result = await mint(collection);
            console.log(result);
            navigate(`/nft/${stats.nextItemAddress}`);
            
        } catch (error) {
            console.error('Minting failed:', error);
            
        }
    }

    const [state, setState] = React.useState({
        displayCount: INITIAL_DISPLAY_COUNT,
        isLoading: false,
        isOwnerView: false
    });

    // Memoize stats calculation
    const stats = useMemo(() => ({
        name: metadata?.name || '',
        description: metadata?.description || '',
        background: metadata?.backgroundUrl || '',
        image: metadata?.imageUrl || '',
        minted_nfts: collectionInfo?.next_item_index || 0,
        nextItemAddress: collectionInfo?.naex_item_address || '',
        total: collectionInfo?.mint_limit || 0,
        price: (collectionInfo?.price || 0) / 1000000000,
        earned: (collectionInfo?.next_item_index || 0) * ((collectionInfo?.price || 0) / 1000000000),
        available: collectionInfo?.mint_limit > 0 
            ? (collectionInfo?.mint_limit || 0) - (collectionInfo?.next_item_index || 0)
            : 0
    }), [
        metadata?.name,
        metadata?.description,
        metadata?.backgroundUrl,
        metadata?.imageUrl,
        collectionInfo?.next_item_index,
        collectionInfo?.naex_item_address,
        collectionInfo?.mint_limit,
        collectionInfo?.price
    ]);

    // Extract view components for better organization
    const StatDisplay = ({ label, value, unit }: { label: string; value: number; unit: string }) => (
        <div className="flex flex-col items-center justify-center">
            <span className="text-[24px] text-[#0099FE]">{label}</span>
            <span className="text-[32px]">{value}</span>
            <span className="text-[20px] text-[#0099FE]">{unit}</span>
        </div>
    );

    const handleLoadMore = React.useCallback(() => {
        setState(prev => ({ ...prev, isLoading: true }));
        
        setTimeout(() => {
            setState(prev => ({
                ...prev,
                isLoading: false,
                displayCount: prev.displayCount >= nftData.length 
                    ? INITIAL_DISPLAY_COUNT 
                    : Math.min(prev.displayCount + LOAD_MORE_INCREMENT, nftData.length)
            }));
        }, LOADING_DELAY);
    }, []);

    const handleViewToggle = React.useCallback(() => {
        setState(prev => ({ ...prev, isOwnerView: !prev.isOwnerView }));
    }, []);

    // Memoize filtered NFT data
    const displayedNFTs = useMemo(() => 
        nftData.slice(0, state.displayCount),
        [state.displayCount]
    );

    return (
        <div className="w-full">
             <OwnerView 
                    isOwnerView={state.isOwnerView}
                   handleViewToggle={handleViewToggle}
                />
             <div className="relative w-full h-[180px]">
                <img src={stats.background} alt="background" />
                <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
                    <PictureAvatar className="w-[160px]" image={stats.image} />
                    <div className="text-[32px]">
                        <span>{stats.name}</span>
                    </div>
                    <div className="text-[24px] text-[#6D6D6D]">
                        <span>ROYALTY: 45%</span>
                    </div>
                </div>
             </div>
             <div className="relative">
                <MotionModal isOpen={showSuccessMessage}>
                    <NftSuccessMessage 
                    className="absolute z-[10] top-0 left-0 w-full bg-black"
                        avatar={stats.image}
                        index={stats.minted_nfts}
                        collectionName={stats.name}
                        onClose={() => setShowSuccessMessage(false)}
                        onClick={() => {navigate(`/nft/${stats.nextItemAddress}`)}}
                    />
                </MotionModal>
                <MotionModal isOpen={showErrorMessage}>
                    <NftErrorMessage 
                        className="absolute z-[10] top-0 left-0 w-full bg-black"
                        avatar={stats.image}
                        index={stats.minted_nfts}
                        collectionName={stats.name}
                        errorMessage="Error message"
                        onClose={() => setShowErrorMessage(false)}
                        onClick={() => setShowErrorMessage(false)}
                    />
                </MotionModal>
             </div>

             <div className="px-[30px]">
                {!state.isOwnerView ? (
                    <div className="w-full h-[310px] pt-[183px] flex justify-between opacity-100 transition-all duration-500 ease-in-out">
                        <div className="w-[36%] aspect-square relative">
                            <img src="/assets/avatar3.png" alt="mint" />
                            <div className="absolute z-[2] top-[0px] w-full h-full">
                                <img src="/assets/avatar-bg.png" alt="mint" />
                            </div>
                        </div>
                        <MintButton className="w-[60%]" price={stats.price} onClick={mintNft} />
                    </div>
                ) : (
                    <div className="h-[310px] flex flex-col items-center justify-center pt-[183px] opacity-100 transition-all duration-500 ease-in-out">
                        <span className="text-[30px] text-[#0099FE]">EARNED</span>
                        <span className="text-[40px]">{stats.earned}</span>
                        <span className="text-[30px] text-[#0099FE]">TON</span>
                    </div>
                )}
               
                <div className="flex justify-center gap-[10px] pt-[30px]">
                    <StatDisplay label="TOTAL" value={stats.total} unit="NFT" />
                    <StatDisplay label="MINTED" value={stats.minted_nfts} unit="NFT" />
                    <StatDisplay label="AVAILABLE" value={stats.available} unit="NFT" />
                </div>

                <div className="pt-[30px]">
                    <ContractCard 
                        className="w-full pt-[10px] pb-[10px]" 
                        length={8} 
                        text="CONTRACT" 
                        address="OGDREe1UU#78vR34m2gl232323IL3l" />
                    <ContractCard   
                        className="w-full py-[10px]" 
                        length={8} 
                        text="OWNER" 
                        address="OGDREe1UU#78vR34m2gl232323IL3l" 
                        onClick={() => {navigate(`/owner/OGDREe1UU#78vR34m2gl232323IL3l`)}}
                        />
                </div>

                <div className="flex flex-col">
                    <span className="text-[24px]">DESCRIPTION:</span>
                    <p className="font-spline-sans-mono text-[13px]  text-[#757575]">
                        {stats.description}
                    </p>
                </div>
                <div className="pt-[20px] pb-[23px] flex pr-[1px] items-end justify-end">
                    <div className="right-[10px] flex items-center justify-center gap-[10px]">
                        <span className="text-[#0099FE] text-[24px]">MORE</span>
                        <Direction color="#0099FE" className="w-[11px] h-[19px] rotate-[90deg]"/>
                    </div>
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
                                'w-full flex-shrink-0 transition-all duration-300 ease-in-out',
                                state.isLoading && 'animate-pulse opacity-60',
                                !state.isLoading && 'opacity-100'
                            )}
                            {...item}
                        />
                    ))}
                </div>
                <div 
                    className={`pt-[17px] flex justify-center flex-col items-center cursor-pointer ${
                        state.isLoading ? 'animate-bounce' : 'hover:scale-105'
                    } transition-all duration-300`}
                    onClick={handleLoadMore}
                >
                    <div className="w-[19px] h-[19px]">
                        <img 
                            src="/assets/direction.svg" 
                            className={`transition-all duration-300 ${
                                state.isLoading ? 'animate-spin rotate-90' : 
                                state.displayCount >= nftData.length ? 'rotate-[270deg]' : 'rotate-90'
                            }`} 
                        />
                    </div>
                    <span className="text-[#0099FE] text-[24px]">
                        {state.isLoading ? 'LOADING...' : state.displayCount >= nftData.length ? 'SHOW LESS' : 'LOAD MORE'}
                    </span>
                </div>
             </div>

        </div>
    )
}
