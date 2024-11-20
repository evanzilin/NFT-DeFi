import * as React from "react";
import { NFT } from "@/types/collectionType";
import ContractCard from "@/components/atomics/contract-card";
import Button from "@/components/atomics/button";

interface NftType {
    nftData: NFT;
}

export default function Nft({ nftData }: NftType) {
    return (
        <div>
            <div className="w-full aspect-square">
                <img src={nftData.image} alt={nftData.name} />
            </div>
            <div className="px-[30px] pt-[20px]">
                <h4 className="text-[32px] max-w-[70%]">{nftData.name}</h4>
                <h5 className="text-[36px] text-[#0099FE]">{nftData.id}</h5>
                <div>
                    <a className="text-[16px] underline">COLLECTION: </a>
                    <span className="text-[16px] font-spline-sans-mono">{nftData.collectionName}</span>
                </div>
                <ContractCard 
                    className="pt-[10px] pb-[10px] justify-start"
                    text="CONTRACT" 
                    length={10}
                    address={nftData.contractAddress} />
                 <ContractCard 
                    className="pt-[10px] pb-[10px]"
                    length={14}
                    text="owner" 
                    address={nftData.owner} />
                 <p className="text-[24px]">DESCRIPTION:</p>
                 <p className="text-[13px] font-spline-sans-mono text-[#757575]">{nftData.description}</p>
                 <div className="pt-[20px]">
                    <p className="text-[24px]">METADATA:</p>
                    {nftData.metaData.map((item, index) => (
                        <div key={index} className="border-b-2 border-[#757575] border-solid flex justify-between pt-[5px]">
                            <p className="w-[50%] text-[13px] text-[#757575] font-spline-sans-mono">{item.key}</p>
                            <p className="w-[50%] text-[13px] text-[#757575] font-spline-sans-mono">{item.value}</p>
                        </div>
                    ))}
                 </div>
                 <div className="flex justify-center">
                 <Button 
                    className="w-[calc(100%-40px)] text-[24px] mt-[34px]"
                    image="/assets/button.svg"
                    text="GO TO COLLECTION" />
                 </div>
            </div>
        </div>
    )
}
