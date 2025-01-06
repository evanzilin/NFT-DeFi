import React from "react";
import ReferralDashboard from "@/components/organisms/referal/referral-dashboard";
import CollapsibleCard from "@/components/atomics/collapsible-card";
import { useOwner } from "@/context/OwnerContext";
import { useWallet } from "@/context/WalletContext";

export default function OwnerReferral() {
    const { isEditView } = useOwner();
    const { walletAddress } = useWallet();
    return (
        isEditView && (
        <CollapsibleCard 
            editTitle="MY REFERRALS" 
            viewTitle="MY REFERRALS" 
            className="w-full px-[30px] text-[30px]"
            viewClassName="text-[30px]"
            isEditView={isEditView}
        >
            <ReferralDashboard 
                className="w-full px-[30px] pt-[25px]"
                isEditView={isEditView}
                walletAddress={walletAddress}
            />
          </CollapsibleCard>
        )
    )
}