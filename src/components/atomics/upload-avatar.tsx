import * as React from "react";
import { useNavigate } from "react-router-dom";
import 'react-image-crop/dist/ReactCrop.css';
import CancelButton from "./cancel-button";
import { SkinData, CollectionDataCache } from "@/types";
import { backend } from "@/services/backend";
import CollectionSkinCard from "./collection-skin-card";
import LoadMoreButton from "./load-more-button";
import { ConfirmModal } from "./confirm-modal";
import MotionModal from "./motion-modal";
import { useWallet } from "@/context/WalletContext";
import { fetchData } from "@/types/collection";
import CropImageModal from "./cropImage";
import { useSnackbar } from "notistack";
interface UploadAvatarProps {
    title: string,
    onAvatarChange: (file: File, nftNumber: string | null) => void;
    onClose?: () => void;
}

export default function UploadAvatar({ title, onAvatarChange, onClose }: UploadAvatarProps) {
    const navigate = useNavigate();
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
    const [selectedSkin, setSelectedSkin] = React.useState<CollectionDataCache>();
    const [selectedSkinNftAddress, setSelectedSkinNftAddress] = React.useState<string>();
    const [showCropModal, setShowCropModal] = React.useState(false);
    const [showConfirmModal, setShowConfirmModal] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);
    const [displayCount, setDisplayCount] = React.useState(6);
    const [allSkins, setAllSkins] = React.useState<SkinData[]>([]);
    const [mySkins, setMySkins] = React.useState<SkinData[]>([]);
    const { walletAddress } = useWallet();
    const { enqueueSnackbar } = useSnackbar();
    const [imageDimensions, setImageDimensions] = React.useState<{ width: number, height: number } | null>(null);

    React.useEffect(() => {
        backend.getTrackingCollcetions().then((allSkins) => {
            console.log(allSkins, "allSkins");
            if (title === 'BACKGROUND') {
                allSkins = allSkins.filter((skin) => skin.category_id === 1);
            } else {
                allSkins = allSkins.filter((skin) => skin.category_id === 2);
            }
            setAllSkins(allSkins);
        });
        if (walletAddress) {
            backend.getAvailableTrackingCollcetions(walletAddress).then((availableSkins) => {
                console.log(availableSkins, "availableSkins");
                if (title === 'BACKGROUND') {
                    availableSkins = availableSkins.filter((skin) => skin.category_id === 1);
                } else {
                    availableSkins = availableSkins.filter((skin) => skin.category_id === 2);
                }
                setMySkins(availableSkins);
            });
           
        }
    }, []);
    
    console.log(mySkins, "mySkins");
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!file.type.match('image/jpe?g')) {
                enqueueSnackbar('Please upload only JPG/JPEG images', {
                    variant: 'error',
                });
                e.target.value = ''; 
                return;
            }
            
            const reader = new FileReader();
            reader.onload = async () => {
                const img = new Image();
                const objectUrl = reader.result as string;
                await new Promise((resolve) => {
                    img.onload = () => {
                        setImageDimensions({ width: img.width, height: img.height });
                        setSelectedImage(objectUrl);
                        setShowCropModal(true);
                        resolve(null);
                    };
                    img.src = objectUrl;
                });
                img.src = reader.result as string;
            };
            reader.readAsDataURL(file);
        }
    };

    const handleApplyConfirm = async () => {
        setShowConfirmModal(false);
        const dataUrl = selectedSkin?.item_data_url;
        if (dataUrl) {
            try {
                const data = await fetchData(dataUrl);
                const response = await fetch(data.image);
                const contentType = data.content_type;
    
                if (contentType?.startsWith('image/')) {
                    const blob = await response.blob();
                    const extension = contentType.split('/')[1];
                    const file = new File([blob], `skin-image.${extension}`, { type: contentType });
                    onAvatarChange(file, selectedSkinNftAddress!);
                } else {
                    console.warn('Unsupported media type:', contentType);
                }
            } catch (error) {
                console.error('Error loading skin image:', error);
            }
        }
    };

    const handleCropComplete = (croppedFile: File) => {
        onAvatarChange(croppedFile, null);
        setShowCropModal(false);
        setSelectedImage(null);
    };

    const handleLoadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            if (displayCount >= allSkins.length) {
                setDisplayCount(4);
            } else {
                setDisplayCount(prev => Math.min(prev + 4, allSkins.length));
            }
            setIsLoading(false);
        }, 300);
    };


    return (
        <div className="flex flex-col w-full items-center text-[28px] text-white">
            <div className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center px-[20px] py-[10px] pointer-events-none bg-[#0099FE] max-w-[430px] mx-auto">
                <span>{`EDIT ${title}`}</span>
                <CancelButton
                    onClick={onClose}
                />
            </div>
            <div className={`relative pt-[73px] pb-[30px] w-full ${showCropModal || showConfirmModal ? 'hidden pointer-events-none' : ''}`}>
                <div className="flex flex-col w-full items-center px-[54px]">
                    <div
                        className="flex flex-col w-full text-center items-center justify-center relative cursor-pointer"
                        onClick={() => {
                            fileInputRef.current?.click();
                        }}>
                        <span className="py-4">UPLOAD PICTURE</span>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/jpg"
                            className="hidden"
                            onChange={handleFileSelect}
                        />
                        <div className="relative">
                            <img
                                src="/assets/upload_picture.svg"
                                alt="upload-picture"
                                className={`${title === 'BACKGROUND' ? 'aspect-[430/180] object-cover' : ''}`}
                            />
                            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] justify-center items-center">
                                <div className="w-[46px] h-[41px] mx-auto">
                                    <img src="/assets/upload-icon.svg" alt="Upload Icon" />
                                </div>
                                <div className="flex flex-col items-center text-[13px] font-spline-sans-mono pt-[5px]">
                                    <span className="line-height-1">2000x2000</span>
                                    <span className="line-height-1">&lt;5MB</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {mySkins.length > 0 && title === 'AVATAR' && (
                        <div className="flex flex-col items-center justify-center">
                            <span className="py-4">MY SKINS</span>
                            <div className="grid gap-4 w-full grid-cols-2">
                                {mySkins.map((item) => (
                                    <CollectionSkinCard
                                        className="aspect-square text-[16px] text-[#747474]"
                                        key={item.address}
                                        title={title}
                                        item={item.collection_data}
                                        onClick={() => {
                                            setSelectedSkin(item.collection_data);
                                            setSelectedSkinNftAddress(item?.item?.address);
                                            setShowConfirmModal(true);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {mySkins.length > 0 && title === 'BACKGROUND' && (
                        <div className="flex flex-col items-center justify-center">
                            <span className="py-4">MY SKINS</span>
                            <div className="grid gap-4 w-full grid-cols-1">
                                {mySkins.map((item) => (
                                    <CollectionSkinCard
                                        className="text-[16px] text-[#747474]"
                                        key={item.address}
                                        title={title}
                                        item={item.collection_data}
                                        onClick={() => {
                                            setSelectedSkinNftAddress(item?.item?.address);
                                            setSelectedSkin(item.collection_data);
                                            setShowConfirmModal(true);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                 
                    <div className="flex flex-col items-center justify-center">
                        <span className="py-4">ALL SKINS</span>
                        <div className={`grid gap-4 w-full grid-cols-${title === 'AVATAR' ? '2' : '1'}`}>
                            {allSkins.slice(0, displayCount).map((item) => (
                                <CollectionSkinCard
                                    className="text-[16px] text-[#747474]"
                                    key={item.address}
                                    title={title}
                                    item={item.collection_data}
                                    onClick={() => navigate(`/collection/${item.address}`)}
                                />
                            ))}
                        </div>
                    </div>
                    

                    {allSkins.length > 6 && (
                        <LoadMoreButton
                            isLoading={isLoading}
                            hasMore={displayCount < allSkins.length}
                            onLoadMore={handleLoadMore}
                        />
                    )}
                </div>
            </div>

            <MotionModal
              isOpen={showCropModal}
            >
                <CropImageModal
                    title={title}
                    image={selectedImage || ''}
                    imageDimensions={imageDimensions || { width: 0, height: 0 }}
                    onClose={() => setShowCropModal(false)}
                    onApply={handleCropComplete}
                />
            </MotionModal>

            <MotionModal
                isOpen={showConfirmModal}
                className=""
            >
                <ConfirmModal
                    onClose={() => setShowConfirmModal(false)}
                    onApply={() => handleApplyConfirm()}
                    item={selectedSkin!}
                    title={title}
                />
            </MotionModal>
        </div>
    );
}

