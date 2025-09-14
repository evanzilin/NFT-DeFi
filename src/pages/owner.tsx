import * as React from "react";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";
import Owner from "@/components/organisms/owner";
import { useParams, useSearchParams } from "react-router-dom";
import { backend } from "@/services/backend";
import { useEffect, useState } from "react";
import { OwnerData } from "@/types";
import { OwnerProvider, useOwner } from "@/context/OwnerContext";

export default function OwnerPage() {
    
    return (
        <OwnerProvider>
              <Owner />
        </OwnerProvider>
    )
}