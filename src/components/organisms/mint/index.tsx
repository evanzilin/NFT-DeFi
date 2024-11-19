import * as React from "react";
import PictureAvatar from "@/components/molecules/mint/picture-avatar";
import MintButton from "@/components/molecules/mint/mint-button";
import ContractCard from "@/components/atomics/contract-card";
import Direction from "@/components/atomics/direction";
import { nftData } from "@/data/nft-data";
import NFTCard from "@/components/atomics/nft-card";
import { useNavigate } from "react-router-dom";

export default function Mint() {
    const navigate = useNavigate();
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);
    const [displayCount, setDisplayCount] = React.useState(20);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isOwnerView, setIsOwnerView] = React.useState(false);

    const handleScrollRight = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const isAtEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 10; // Adding small buffer

            if (isAtEnd) {
                container.scrollTo({
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                container.scrollBy({
                    left: 163, // Width of one card + gap
                    behavior: 'smooth'
                });
            }
        }
    };

    const handleLoadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            if (displayCount >= nftData.length) {
                setDisplayCount(20 );
            } else {
                setDisplayCount(prev => Math.min(prev + 4, nftData.length));
            }
            setIsLoading(false);
        }, 300);
    };

    const handleViewToggle = () => {
        setIsOwnerView(prev => !prev);
    };

    return (
        <div className="w-full">
             <div className="relative w-full h-[180px]">
                <div className="absolute bg-black top-0 left-[50%] w-[190px] translate-x-[-50%] flex items-center justify-center gap-[10px] px-[14px] py-[6px]">
                    <div 
                        className={`text-[18px] transition-all duration-300 ${
                            isOwnerView ? 'text-[#FE0000]' : 'text-[#0099FE]'
                        }`}
                    >
                        {isOwnerView ? 'OWNER VIEW' : 'USER VIEW'}
                    </div>
                    <div 
                        className="cursor-pointer hover:scale-110 transition-transform duration-300"
                        onClick={handleViewToggle}
                    >
                        <svg 
                            width="22" 
                            height="22" 
                            viewBox="0 0 22 22" 
                            fill="none" 
                            xmlns="http://www.w3.org/2000/svg"
                            className={`transition-transform duration-500 ${
                                isOwnerView ? 'rotate-180' : 'rotate-0'
                            }`}
                        >
                            <path 
                                fill-rule="evenodd" 
                                clip-rule="evenodd" 
                                d="M6.29169 0H15.7188V3.14734H18.8542V6.28422H22V9.43156H18.8542V6.28422H15.7188V3.14734H6.29169V6.28422H9.43753V9.43156H0.0104513V0H3.15629V3.14734H6.29169V0ZM3.13539 15.7158H0V12.5684H3.13539V15.7158H6.28124V18.8527H15.6979V15.7158H12.5625V12.5684H21.9791V22H18.8437V18.8527H15.6979V22H6.28124V18.8527H3.13539V15.7158Z" 
                                className={`transition-colors duration-300 ${
                                    isOwnerView ? 'fill-[#FE0000]' : 'fill-[#0099FE]'
                                }`}
                            />
                        </svg>
                    </div>
                </div>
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
                {isOwnerView ? (
                    <div className="w-full pt-[183px] flex justify-between opacity-100 transition-all duration-500 ease-in-out">
                        <div className="w-[36%] aspect-square relative">
                            <img src="/assets/avatar3.png" alt="mint" />
                            <div className="absolute z-[2] top-[0px] w-full h-full">
                                <img src="/assets/avatar-bg.png" alt="mint" />
                            </div>
                        </div>
                        <MintButton className="w-[60%]" price={10} onClick={() => {}} />
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center pt-[183px] opacity-100 transition-all duration-500 ease-in-out">
                        <span className="text-[30px] text-[#0099FE]">EARNED</span>
                        <span className="text-[40px]">340</span>
                        <span className="text-[30px] text-[#0099FE]">TON</span>
                    </div>
                )}
               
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
                <div className="pt-[20px] pb-[23px] flex pr-[1px] items-end justify-end">
                    <div className="right-[10px] flex items-center justify-center gap-[10px]">
                        <span className="text-[#0099FE] text-[24px]">MORE</span>
                        <Direction color="#0099FE" className="w-[11px] h-[19px] rotate-[90deg]"/>
                    </div>
                </div>
             </div>

             <div className="w-full bg-white pt-[20px] pb-[20px] px-[30px]">
                <div className="pb-[23px]">
                    <span className="text-[30px] text-black">ALREADY CREATED</span>
                </div>
                <div className="w-full grid grid-cols-4 gap-[10px] transition-all duration-500 ease-in-out">
                    {nftData.slice(0, displayCount).map((item, index) => (
                        <NFTCard 
                            key={index}
                            className={`w-full flex-shrink-0 transition-all duration-300 ease-in-out ${
                                isLoading ? 'animate-pulse opacity-60' : 'opacity-100'
                            }`}
                            image={item.image}
                            name={item.name}
                            id={item.id}
                            ownerAddress={item.ownerAddress}
                        />
                    ))}
                </div>
                <div 
                    className={`pt-[17px] flex justify-center flex-col items-center cursor-pointer ${
                        isLoading ? 'animate-bounce' : 'hover:scale-105'
                    } transition-all duration-300`}
                    onClick={handleLoadMore}
                >
                    <div className="w-[19px] h-[19px]">
                        <img 
                            src="/assets/direction.svg" 
                            className={`transition-all duration-300 ${
                                isLoading ? 'animate-spin rotate-90' : 
                                displayCount >= nftData.length ? 'rotate-[270deg]' : 'rotate-90'
                            }`} 
                        />
                    </div>
                    <span className="text-[#0099FE] text-[24px]">
                        {isLoading ? 'LOADING...' : displayCount >= nftData.length ? 'SHOW LESS' : 'LOAD MORE'}
                    </span>
                </div>
                </div>

        </div>
    )
}