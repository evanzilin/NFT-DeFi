import * as React from "react";
import ContractCard from "@/components/atomics/contract-card";
import { useParams } from "react-router-dom";
import OwnerAvatar from "@/components/molecules/owner/owner-avatar";
import { exampleOwnerData } from "@/data/owner";
import { useState, useMemo, useEffect } from "react";
import { useTelegram } from "@/hooks/useTelegram";
import CopyToClipboard from "@/components/atomics/copytoClipboard";
import ApplyButton from "@/components/atomics/apply-button";
import Statistics from "@/components/molecules/referal/statistics";
import Button from "@/components/atomics/button";
import Direction from "@/components/atomics/direction";
import EditButton from "@/components/atomics/edit-button";
import ShareButton from "@/components/atomics/share-button";
import InviteFriendButton from "@/components/atomics/invite-friend-button";
import { useNavigate } from "react-router-dom";
import { backend } from "@/services/backend";
import { useWallet } from "@/context/WalletContext";
import { OwnerFileItem } from "@/services/backend";

interface ReferralStats {
  referrals: number;
  collections: number;
  total_earned: number;
}

export default function Referal() {
  const { address } = useParams();
  const [ownerData, setOwnerData] = useState(exampleOwnerData);
  const { isAuthenticated, user } = useTelegram();
  const { walletAddress } = useWallet();
  const navigate = useNavigate();
  const [referralStats, setReferralStats] = useState<ReferralStats | null>(null);

  useEffect(() => {
    const fetchReferralStats = async () => {
      const stats = await backend.getReferralStats(walletAddress!);
      setReferralStats(stats);
    };
    fetchReferralStats();
  }, [walletAddress]);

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
            
            setOwnerData(prev => ({
              ...prev,
              avatar: latestAvatar?.url || prev.avatar,
              background: latestCover?.url || prev.background,
            }));
          }
  
      } catch (error) {
        console.error('Error fetching owner data:', error);
        alert(error);
      }
    };

    fetchOwnerData();
  }, []);

  return (
    <div className={`w-full relative`}>
      <div className="relative w-full h-[180px]">
        <img src={ownerData.background || '/assets/owner-bg.jpg'} alt="background" />    
        <div className={`absolute bottom-[-52px] left-[10px] z-[1] hover:cursor-pointer`} onClick={() => navigate(-1)}>
            <div className="flex gap-[10px] items-center">
                <Direction className="w-[24px] h-[24px] rotate-180" color="#0099FE" />
                <span className="text-[27px] text-[#0099FE]">BACK</span>
            </div>
        </div>
            
        <InviteFriendButton className="absolute bottom-[-52px] right-[80px] z-[1] opacity-[40%]" color="white"/>

        <ShareButton className="absolute bottom-[-49px] right-[28px] z-[1]"/>
        
        <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
          <div className="relative">
            <OwnerAvatar 
                className={`w-[143px] rounded-full`}
                image={ownerData.avatar || '/assets/owner-avatar.png'} 
            /> 
           </div>  
          
          <div className={`text-[32px]`}>
            <span>{user?.username || ''}</span>
          </div>
          <ContractCard 
            className={`pt-[10px] pb-[10px] w-[calc(100vw-61px)] max-w-[374px]`}  
            length={12}
            text="WALLET" 
            address={address || ''} />
        </div>
       
      </div>
      <div className="w-full px-[28px] pt-[150px]">
            <div>
                <div className={`text-[32px] flex  gap-[10px] pb-[5px]`}>
                    <span className="text-[32px]">MY REF. LINK</span>
                    <span className="text-[#0099FE] text-[28px] hover:cursor-pointer">?</span>
                </div>
                <CopyToClipboard 
                    className={`pt-[10px] pb-[10px]`}  
                    length={7}
                    text={`https://app.simplenft.io/?ref=${address}` || ''}  
                />
            </div>
            <div className="pb-[20px]">
                <div className={`text-[32px] flex  gap-[10px] pb-[5px]`}>
                    <span className="text-[32px]">PARTNER LINK</span>
                    <span className="text-[#0099FE] text-[28px] hover:cursor-pointer">?</span>
                </div>
                <CopyToClipboard 
                    className={`pt-[10px] pb-[10px] pointer-events-none opacity-40`}  
                    length={7}
                    text={`https://app.simplenft.io/?ref=${address}` || ''} 
                />
            </div>
            <div className="pr-[20px] pl-[20px] flex items-center">
                <ApplyButton 
                    className={`w-full text-[26px]`}  
                    image="/assets/button.svg"
                    text="APPLY FORM" 
                />
            </div>

            <Statistics 
                className={`pt-[20px]`}
                referralCount={referralStats?.referrals || 0}
                collectionsCreated={referralStats?.collections || 0}
                nftMinted={100}
                referralsCashback={100}
                tonsCollected={100}
            />
            <div className="relative flex items-center justify-center pt-[35px] pb-[48px] gap-[10px]">
                <div className="pr-[20px] pl-[20px]">
                    <Button 
                        className={`w-full text-[24px] text-[#0A0A0A]`}  
                        image="/assets/disabled-button.svg"
                        text={`CLAIM ${referralStats?.total_earned} TON`} 
                    />
                </div>
                <span className="absolute right-[-10px] text-[#0099FE] text-[28px] hover:cursor-pointer">?</span>
            </div>
          </div>
    </div>
  );
} 