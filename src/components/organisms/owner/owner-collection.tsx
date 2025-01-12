import * as React from "react";
import CollectionCard from "@/components/molecules/create-collection/collection-card";
import { useNavigate, useParams } from "react-router-dom";
import { useOwner } from "@/context/OwnerContext";
import LoadMoreButton from "@/components/atomics/load-more-button";
import { useWallet } from "@/context/WalletContext";
import { useEffect } from "react";
import CollapsibleGroup from "@/components/atomics/collapsible-group";
interface OwnerCollectionProps {
    collectionData: any[];
}

export default function OwnerCollection({ collectionData }: OwnerCollectionProps) {
    const navigate = useNavigate();
    const [displayCount, setDisplayCount] = React.useState(4);
    const [isLoading, setIsLoading] = React.useState(false);
    const [showOwnerView, setShowOwnerView] = React.useState(false);
    const { isEditView, isOwnerView } = useOwner();
    const { walletAddress } = useWallet();
    const { address } = useParams();

    const handleLoadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            if (displayCount >= collectionData.length) {
                setDisplayCount(4);
            } else {
                setDisplayCount(prev => Math.min(prev + 4, collectionData.length));
            }
            setIsLoading(false);
        }, 300);
    };

    useEffect(() => {
        if (walletAddress) {
            if (walletAddress === address) {
                setShowOwnerView(true);
            } else {
                setShowOwnerView(false);
            }
        }
    }, [walletAddress, address]);

    return (
        <CollapsibleGroup
            isEditView={isEditView}
            editTitle={isOwnerView && showOwnerView ? "MY COLLECTIONS" : "WALLET COLLECT."}
            viewTitle={isOwnerView && showOwnerView ? "MY COLLECTIONS" : "WALLET COLLECT."}
            className="w-full px-[30px] text-[30px]"
            extendedViewClassName={`w-full px-[30px] py-[15px] text-[30px] ${collectionData.length > 0 ? 'bg-white text-black' : 'bg-black text-white'}`}
            collapsedViewClassName="w-full px-[30px] py-[15px] text-[30px] bg-black text-white"
        >
            <div className={`w-full bg-white px-[30px] ${collectionData.length > 0 ? 'pt-[20px] pb-[20px]' : ''
                }`}>
                <div className="grid grid-cols-2 gap-[10px] transition-all duration-500 ease-in-out">
                    {collectionData.slice(0, displayCount).map((item, index) => (
                        <CollectionCard
                            key={index}
                            className={`w-full flex-shrink-0 transition-all duration-300 ease-in-out ${isLoading ? 'animate-pulse opacity-60' : 'opacity-100'
                                }`}
                            onClick={() => navigate(`/collection/${item.address}`)}
                            data_url={item.data_url}
                            value={item.price * item.next_item_index / 1000000000}
                            totalMintCount={item.mint_limit}
                            currentMintedCount={item.next_item_index}
                        />
                    ))}
                </div>
                {collectionData.length > 4 && (
                    <LoadMoreButton
                        isLoading={isLoading}
                        hasMore={displayCount < collectionData.length}
                        onLoadMore={handleLoadMore}
                    />
                )}
            </div>
        </CollapsibleGroup>
    )
}
