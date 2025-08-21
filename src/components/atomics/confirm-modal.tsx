import React, { useEffect, useState } from 'react';
import CancelButton from './cancel-button';
import Button from './button';
import { fetchData } from '@/types/collection';
import { linkify } from '@/components/utils/linkify';
import { ItemFileData } from '@/types/collection';
import { videoPack } from '../utils/videoPack';
import LoadingStatus from './loading-status';

interface ConfirmModalProps {
    onClose: () => void;
    onApply?: () => void;
    item: any;
    title: string;
}

export const ConfirmModal = ({ onClose, onApply, item, title }: ConfirmModalProps) => {
    const [isIOS, setIsIOS] = useState<boolean>(false);
    const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);
    const [metaData, setMetaData] = useState<ItemFileData>();

    useEffect(() => {
        const fetchNFTData = async () => {
            try {
                const [metadataData] = await Promise.all([
                    fetchData(item.item_data_url),
                ]);
                setMetaData(metadataData);
            } catch (error) {
                console.error('Error fetching NFT data:', error);
            }
        };

        fetchNFTData();
    }, [item]);

    if (!metaData) return (
        <div className="flex flex-col h-screen">
            <LoadingStatus status="loading" text={['Loading...']} />
        </div>
    );


    return (
        <div className="flex flex-col h-screen">
            <div className="max-w-[430px] fixed top-0 flex justify-between items-center pt-[33px] pb-[20px] bg-[#0099FE] w-full">
                <span className='text-[24px]'>CONFIRM</span>
                <CancelButton
                    onClick={onClose}
                />
            </div>
            <div className="flex flex-col w-full h-full overflow-y-auto mt-[60px] text-[33px] text-white">
                <span className="text-[26px] p-[20px] text-white">{metaData.name}</span>
                {!(metaData.content_type?.startsWith('video')) && <img src={metaData.image} alt="nft-image" className="max-w-[430px] max-h-[430px] object-contain" />}
                {metaData.content_type?.startsWith('video') &&
                    videoPack(isIOS, metaData.image, setIsVideoLoaded)
                }
                <div className="flex flex-col w-full text-[15px] p-[20px] text-white">
                    <p className="whitespace-pre-wrap">{metaData.description ? linkify(metaData.description) : ''}</p>
                </div>

                <div className="flex justify-center items-center pb-[50px]">
                    <Button
                        className=" custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
                        image="/assets/button.svg"
                        text="APPLY"
                        onClick={onApply}
                    />
                </div>
            </div>
        </div>
    );
};