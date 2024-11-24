import * as React from "react";
import Button from "./button";

interface NftSuccessMessageProps {
    avatar: string;
    index: number; 
    className?: string;
    collectionName: string;
    onClose: () => void;
    onClick: () => void;
}

export default function NftSuccessMessage({className, avatar, index, collectionName, onClose, onClick}: NftSuccessMessageProps) {
    return (
        <div className={`${className} `}>
            <div className="relative min-h-[750px]">
                <header className="flex justify-between items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#0099FE] ">
                    <div className="text-[33px]">
                        <span >CONGRATULATION!</span>     
                    </div>
                    <div className="w-[29px] h-[29px] hover:cursor-pointer" onClick={onClose}>
                        <img src="/assets/cancel.svg" alt="cancel" />
                    </div>
                </header>
                <main className="pt-[58px] pb-[120px] pl-[54px] pr-[54px] text-[24px] font-spline-sans-mono">
                    <div className="w-[145px] aspect-square relative">
                        <img src={avatar} alt="avatar" />
                        <div className="absolute top-0 left-0 w-[145px] aspect-square  flex justify-center items-center">
                            <img src="/assets/avatar-bg.png" alt="index" />
                        </div>
                    </div>
                    <p className="text-[#0099FE] font-spline-sans-mono">
                        You successfully created NFT <br className="text-[#0099FE]">#{index}</br> from "<br>{collectionName}</br>"!
                    </p>
                </main>
                <div className="pt-[100px] w-full">
                    <Button 
                        className="w-full custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out" 
                        image="/assets/button.svg" 
                        text="GO TO NFT" 
                        onClick={() => {onClick()}}
                    />
                </div>

            </div>
        </div>
    )
}