import * as React from "react";
import PictureAvatar from "../../molecules/mint/picture-avatar";
import MintButton from "../../molecules/mint/mint-button";
import ContractCard from "../../atomics/contract-card";
import Direction from "@/components/atomics/direction";

export default function Mint() {
    return (
        <div className="w-full">
             <div className="relative w-full h-[180px]">
                <img src="/assets/avatar.png" alt="background" />
                <div className="w-full absolute left-[50%] translate-x-[-50%] translate-y-[-80px] flex flex-col items-center justify-center">
                    <PictureAvatar className="w-[160px]" image="/assets/avatar.png" />
                    <div className="text-[32px]">
                        <span>PUNK MONSTERS</span>
                    </div>
                    <div className="text-[24px] text-[#6D6D6D]">
                        <span>ROYALTY: 45%</span>
                    </div>
                </div>
             </div>

             <div className="px-[30px]">
                <div className="w-full pt-[183px] flex justify-between">
                    <div className="w-[36%] aspect-square relative">
                        <img src="/assets/avatar3.png" alt="mint" />
                        <div className="absolute z-[2] top-[0px] w-full h-full">
                            <img src="/assets/avatar-bg.png" alt="mint" />
                        </div>
                    </div>
                    <MintButton className="w-[60%]" price={10} onClick={() => {}} />
                </div>

                <div className="flex  justify-center gap-[10px] pt-[30px]">
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-[24px] text-[#0099FE]">TOTAL</span>
                        <span className="text-[32px] ">500</span>
                        <span className="text-[20px] text-[#0099FE]">NFT</span>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-[24px] text-[#0099FE]">MINTED</span>
                        <span className="text-[32px] ">35</span>
                        <span className="text-[20px] text-[#0099FE]">NFT</span>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-[24px] text-[#0099FE]">AVAIBLE</span>
                        <span className="text-[32px] ">465</span>
                        <span className="text-[20px] text-[#0099FE]">NFT</span>
                    </div>
                </div>

                <div className="pt-[30px]">
                    <ContractCard 
                        className="w-full pt-[10px] pb-[10px]"  
                        text="CONTRACT" 
                        address="OGDREe1UU#78vR34m2gl232323IL3l" />
                    <ContractCard   
                        className="w-full py-[10px]"  
                        text="OWNER" 
                        address="OGDREe1UU#78vR34m2gl232323IL3l" />
                </div>

                <div className="flex flex-col">
                    <span className="text-[24px]">DESCRIPTION:</span>
                    <p className="font-spline-sans-mono text-[13px]  text-[#757575]">
                    What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this hallow night?What are you up to on this 
                    </p>
                </div>
                <div className="pt-[20px] flex pr-[1px] items-end justify-end">
                    <div className="right-[10px] flex items-end justify-center gap-[10px]">
                        <span className="text-[#0099FE] text-[24px]">MORE</span>
                        <Direction color="#0099FE" className="w-[11px] h-[19px] rotate-[90deg]"/>
                    </div>
                </div>

             </div>

        </div>
    )
}