import * as React from "react";
import Mint from "@/components/organisms/mint";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";
import Owner from "@/components/organisms/owner";

export default function OwnerPage() {
    return (
        <>
            <Header />
              <Owner />
            <Footer />
        </>
    )
}