import * as React from "react";
import ContractCard from "@/components/atomics/contract-card";
import OwnerView from "@/components/atomics/owner-view";
import { useNavigate, useParams } from "react-router-dom";
import OwnerAvatar from "@/components/molecules/owner/owner-avatar";
import StatCard from "@/components/atomics/stat-card";
import { exampleOwnerData , exampleResponse} from "@/data/owner";
import TextArea from "@/components/atomics/text-area";
import Social from "@/components/molecules/owner/social";
import ImageUploadButton from "@/components/atomics/image-upload-button";
import EditView from "@/components/atomics/edit-view";
import { useState, useMemo } from "react";
import { OwnerData} from "@/types";
import { useWallet } from "@/context/WalletContext";
import { useTelegram } from "@/hooks/useTelegram";
import EditButton from "@/components/atomics/edit-button";
import InviteFriendButton from "@/components/atomics/invite-friend-button";
import ShareUrl from "@/components/atomics/share-url";
import {backend} from "@/services/backend";
import { OwnerFileItem } from "@/services/backend";
import { enqueueSnackbar } from "notistack";
import { PhotoCategories } from "@/services/backend";
import CancelButton from "@/components/atomics/cancel-button";
interface OwnerProps  {
  className?: string;
  ownerDatas: OwnerData | null;
}


export default function OwnerEditView({ className, ownerDatas }: OwnerProps) {
  const navigate = useNavigate();
  const { address } = useParams();
  const { walletAddress } = useWallet();
  const [isOwnerView, setIsOwnerView] = React.useState(true);
  const [isEditView, setIsEditView] = React.useState(false);
  const [ownerData, setOwnerData] = useState(exampleOwnerData);
  const [socialValues, setSocialValues] = useState(exampleOwnerData.socials.map(s => s.url));
  const { isAuthenticated, user } = useTelegram();
  const [showOwnerView, setShowOwnerView] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
  const [originalAvatarUrl, setOriginalAvatarUrl] = useState<string | null>(null);
  const [originalBackgroundUrl, setOriginalBackgroundUrl] = useState<string | null>(null);
  const [originalDescription, setOriginalDescription] = useState("");

  const stats = useMemo(() => ({
    created_collections: ownerDatas?.collections?.length || 0,
    minted_nfts: ownerDatas?.collections?.reduce((sum, collection) => sum + collection.next_item_index , 0) || 0,
    earned: Number((ownerDatas?.collections?.reduce((sum, collection) => 
      sum + (collection.next_item_index * collection.price/1000000000), 0) || 0).toFixed(2)),
  }), [ownerDatas]);

  React.useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        // const response = await backend.getOwnerPhotos(address!);
        const response: OwnerFileItem[] = await backend.getOwnerPhotos(address!);
        console.log(response, "response")
         
        if (response && response.length > 0) {
        
        // Add safety checks for empty arrays
            const avatarItems = response.filter(item => item.category === "avatar") ;
            const coverItems = response.filter(item => item.category === "cover") ;

            const latestAvatar = avatarItems.length > 0 
              ? avatarItems.reduce((prev, current) => (prev.id > current.id ? prev : current))
              : null;
            
            const latestCover = coverItems.length > 0
              ? coverItems.reduce((prev, current) => (prev.id > current.id ? prev : current))
              : null;
            
            const walletDescription = await backend.getWalletDescription(address!);
            console.log(walletDescription, "walletDescription")
            setOwnerData(prev => ({
              ...prev,
              avatar: latestAvatar?.url || prev.avatar,
              background: latestCover?.url || prev.background,
              info: walletDescription || prev.info
            }));
          }
  
      } catch (error) {
        console.error('Error fetching owner data:', error);
        alert(error);
      }
    };

    fetchOwnerData();
  }, []);


  React.useEffect(() => {
    if (walletAddress) {
       if(walletAddress === address) {
         setShowOwnerView(true);
       }
    }
  }, [walletAddress]);

  const handleViewToggle = () => {
    setIsOwnerView(!isOwnerView);
  }

  const showEdit = () => {
    setOriginalAvatarUrl(ownerData.avatar);
    setOriginalBackgroundUrl(ownerData.background);
    setIsEditView(true);
  }

  const handleEdit = async () => {
    if (!isAuthenticated) {
      return;
    }
    try {
        const initData = window.Telegram?.WebApp?.initData || '';
        
        if (avatarFile) {
            const avatarResponse = await backend.uploadOwnerPhoto(
                avatarFile,
                initData,
                address!,
                'avatar',
            );
            console.log('Avatar upload response:', avatarResponse);
            if (avatarResponse) {
                enqueueSnackbar('Avatar upload successful', { variant: 'success' , autoHideDuration: 1000});
            } else {
                enqueueSnackbar('Avatar upload failed', { variant: 'error' , autoHideDuration: 1000});
            }
           
         }
        
        if (backgroundFile) {
            const backgroundResponse = await backend.uploadOwnerPhoto(
                backgroundFile,
                initData,
                address!,
                'cover'
            );
           if (backgroundResponse) {
            enqueueSnackbar('Background upload successful', { variant: 'success' , autoHideDuration: 1000});
           } else {
            enqueueSnackbar('Background upload failed', { variant: 'error' , autoHideDuration: 1000});
           }
        }

        if (originalDescription !== ownerData.info) {
          const descriptionResponse = await backend.updateWalletDescription(
              {address: address!, 
              text: ownerData.info, 
              telegramInitData: initData});
          console.log(descriptionResponse, "descriptionResponse")
          if (descriptionResponse) {
            enqueueSnackbar('Description updated', { variant: 'success' , autoHideDuration: 1000});
          } else {
            enqueueSnackbar('Description update failed', { variant: 'error' , autoHideDuration: 1000});
          }
        }
        
    } catch (error) {
        console.error('Error uploading photos:', error);
        enqueueSnackbar('Error uploading photos', { variant: 'error' , autoHideDuration: 1000});
    }
    setIsEditView(false);
    setAvatarFile(null);
    setBackgroundFile(null);
  };

  const handleCancel = () => {
    setOwnerData(prev => ({
      ...exampleOwnerData,
      avatar: originalAvatarUrl || exampleOwnerData.avatar,
      background: originalBackgroundUrl || exampleOwnerData.background,
      info: originalDescription || exampleOwnerData.info
    }));
    setSocialValues(exampleOwnerData.socials.map(s => s.url));
    setIsEditView(false);
    setAvatarFile(null);
    setBackgroundFile(null);
  };

    const updateBackground = (file) => {
        if (file) {
            setBackgroundFile(file);
            setOwnerData(prev => ({
                ...prev,
                background: URL.createObjectURL(file)
            }));
        }
    }

    const updateAvatar = (file) => {
        if (file) {
            setAvatarFile(file);
            setOwnerData(prev => ({
                ...prev,
                avatar: URL.createObjectURL(file)
            }));
        }
    }

    const removeAvatar = async () => {
      try {
        const response = await fetch('/assets/owner-avatar.png');
        const blob = await response.blob();
        const defaultAvatarFile = new File([blob], 'owner-avatar.png', { type: 'image/png' });
        
        setOwnerData(prev => ({
          ...prev,
          avatar: '/assets/owner-avatar.png'
        }));
        setAvatarFile(defaultAvatarFile);
      } catch (error) {
        console.error('Error setting default avatar:', error);
        setOwnerData(prev => ({
          ...prev,
          avatar: '/assets/owner-avatar.png'
        }));
        setAvatarFile(null);
      }
    };

    const updateInfo = (e) => {
        setOriginalDescription(ownerData.info);
        setOwnerData(prev => ({
            ...prev,
            info: e.target.value
        }));
    }
    const updateState = (index) => {
      console.log(index, "index")
      setOwnerData(prev => ({
        ...prev,
        stats: prev.stats.map((s, i) => 
          i === index ? { ...s, isVisible: !s.isVisible } : s
        )
      }));
    }

  const handleSocialChange = (index: number, value: string) => {
    // Update the socialValues state
    setSocialValues(prev => {
      const newValues = [...prev];
      newValues[index] = value;
      return newValues;
    });

    // Update the ownerData state with new social URL
    setOwnerData(prev => ({
      ...prev,
      socials: prev.socials.map((social, i) => 
        i === index ? { ...social, url: value } : social
      )
    }));
  };

  // Update initial owner data with Telegram info if authenticated
  // React.useEffect(() => {
  //   if (isAuthenticated && user) {
  //     setOwnerData(prev => ({
  //       ...prev,
  //       name: user.username || prev.name,
  //       avatar: user.photo_url || prev.avatar
  //     }));
  //   }
  // }, [isAuthenticated, user]);

  

  return (
    <div className={`w-full relative`}>
      {!isEditView && showOwnerView && (
        <OwnerView 
          isOwnerView={isOwnerView}
          handleViewToggle={handleViewToggle}
        />
      )}
      {isEditView && showOwnerView && (
        <EditView 
          className="fixed top-[90px] left-[50%] translate-x-[-50%] z-[1] bg-black"
          handleEdit={handleEdit}
          handleCancel={handleCancel}
        />
      )}
      <div className="relative w-full h-[180px]">
        <img src={ownerData.background || '/assets/owner-bg.jpg'} className={`${isEditView ? 'opacity-40' : ''}`} alt="background" />
        {isEditView && (
            <ImageUploadButton 
                className="absolute top-[24px] right-[24px]"
                maxResolution={{width: 2880,height: 640}}
                maxFileSize={5}
                onFileSelect={(file) => {
                    updateBackground(file);
                }}
            />
        )}
        {isOwnerView && showOwnerView && (
          <>
            <EditButton 
              className={`${isEditView ? 'opacity-40' : ''} absolute bottom-[-52px] left-[40px] z-[1] hover:cursor-pointer`} 
              color={`${isEditView ? 'white' : '#0099FE'}`}
              onClick={() => showEdit()}
            />
            <InviteFriendButton 
              className={`${isEditView ? 'opacity-40' : ''} absolute bottom-[-52px] right-[80px] z-[1] hover:cursor-pointer`} 
              color={`${isEditView ? 'white' : '#0099FE'}`}
              onClick={() => navigate(`/referal/${address}`)}
            />
          </>
        )}
  
        <ShareUrl 
            className={`${isEditView ? 'opacity-40 pointer-events-none' : ''} absolute bottom-[-49px] right-[28px] z-[1] hover:cursor-pointer`} 
            buttonColor={`${isEditView ? 'white' : '#0099FE'}`}
            path={`owner/${address}`}
            walletAddress={walletAddress}
        />

        <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
          <div className="relative">
            <OwnerAvatar 
                className={`${isEditView ? 'opacity-40' : ''} w-[143px] rounded-full`}
                image={ownerData.avatar || '/assets/owner-avatar.png'} 
            />
            {isEditView && (
              <>
                <ImageUploadButton 
                    className="absolute z-[10] top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
                    maxResolution={{width: 1024, height: 1024}}
                    maxFileSize={2}
                    onFileSelect={(file) => {
                        updateAvatar(file);
                    }}
                />
                <CancelButton 
                    className="absolute z-[11] top-[0%] right-[0%] w-[31px] h-[31px]" 
                    color="red"
                    onClick={() => {removeAvatar()}} />
              </>
               
            )}
          </div>  
          
          <div className={`${isEditView ? 'opacity-40' : ''} text-[32px]`}>
            <span>{showOwnerView ? user?.username || '' : 'unknown'}</span>
          </div>
          <ContractCard 
            className={`pt-[10px] pb-[10px] w-[calc(100vw-61px)] max-w-[374px]`}  
            length={12}
            text="WALLET" 
            address={address || ''} />
        </div>
      </div>

      <div className="px-[30px] pt-[193px]">
        <div className="flex justify-center gap-[10px] pb-[50px]">
          <StatCard 
            key="collections"
            title="Created"
            subtitle="COLLECTIONS"
            value={stats.created_collections}
            isVisible={ownerData.stats[0].isVisible}
            isOwnerView={isOwnerView}
            isEditView={isEditView}
            onChange={() => updateState(0)}
          />
          <StatCard 
            key="nfts"
            title="Minted"
            subtitle="NFTs"
            value={stats.minted_nfts}
            isVisible={ownerData.stats[1].isVisible}
            isOwnerView={isOwnerView}
            isEditView={isEditView}
            onChange={() => updateState(1)}
          />
          <StatCard 
            key="earned"
            title="Earned"
            subtitle="TON"
            value={stats.earned}
            isVisible={ownerData.stats[2].isVisible}
            isOwnerView={isOwnerView}
            isEditView={isEditView}
            onChange={() => updateState(2)}
          />
        </div>

        <div className="flex flex-col">
          <span className="text-[24px]">INFO:</span>
          <TextArea 
            className="h-[173px]"
            value={ownerData.info}
            totalTextCount={100}
            notEditable={!isEditView}
            onChange={(e) => {
                updateInfo(e)
            }}
          />
        </div>
        {/* <div className="pt-[20px] pb-[23px] flex pr-[1px] items-end justify-end">
          <div className="right-[10px] flex items-center justify-center gap-[10px]">
            <span className="text-[#0099FE] text-[24px]">MORE</span>
            <Direction color="#0099FE" className="w-[11px] h-[19px] rotate-[90deg]"/>
          </div>
        </div> */}
        <div className={`flex ${isEditView ? 'flex-col gap-[10px]' : 'flex-row gap-[20px]'} py-[30px]`}>
           {ownerData.socials.map((social, index) => (
            <Social 
              key={index} 
              {...{ [social.type]: social.url }}
              value={social.url}
              onChange={(value) => handleSocialChange(index, value)}
              isEditView={isEditView}
            />
           ))}
        </div>
      </div>
    </div>
  );
} 