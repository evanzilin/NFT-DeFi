import * as React from "react";
import Mint from "@/components/organisms/mint";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";

export default function MintPage() {
    return (
        <>
            <Header />
                <Mint />
            <Footer />
        </>
    )
}