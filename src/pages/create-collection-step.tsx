import * as React from "react";
import { useParams } from "react-router-dom";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";
import CreateCollectionStep from "@/components/organisms/create-collection/step";
export default function CreateCollectionStepPage() {
    const { step } = useParams();

    return (
       <>
            <Header />
            <CreateCollectionStep step={Number(step)} />
            
       </>
    )
}