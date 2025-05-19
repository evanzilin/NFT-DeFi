import React, { useEffect, useState } from "react";
import ReferralDashboard from "@/components/organisms/referal/referral-dashboard";
import CollapsibleCard from "@/components/atomics/collapsible-card";
import { useOwner } from "@/context/OwnerContext";
import { useWallet } from "@/context/WalletContext";
import { useParams } from "react-router-dom";

export default function OwnerReferral() {
    const { address } = useParams();
    const { walletAddress } = useWallet();
    const { isEditView, isOwnerView } = useOwner();
    console.log(walletAddress, address, "address");

    return (
        ( address === walletAddress ) && (
            <CollapsibleCard
                editTitle="MY REFERRALS"
                viewTitle="MY REFERRALS"
                className="w-full px-[30px]"
                viewClassName="text-[30px]"
                isEditView={isEditView || isOwnerView}
            >
                <ReferralDashboard
                    className="w-full pt-[25px]"
                    isEditView={isEditView || isOwnerView}
                    walletAddress={walletAddress}
                />
            </CollapsibleCard>
        )
    )
}