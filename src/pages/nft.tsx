import * as React from "react";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";
import Owner from "@/components/organisms/owner";
import NFT from "@/components/organisms/nft";
import { nft } from "@/data/nft-data";
export default function NftPage() {
    return (
        <>
            <Header />
                <NFT nftData={nft} />
            <Footer />
        </>
    )
}