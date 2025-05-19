import * as React from "react";
import { useState, useEffect } from "react";
import Button from "./button";

interface NftSuccessMessageProps {
    avatar: string;
    index: number; 
    className?: string;
    collectionName: string;
    videoUrl: string;
    mimeType: string;
    isSBT: boolean;
    onClose: () => void;
    onClick: () => void;
}

export default function NftSuccessMessage({className, avatar, index, collectionName, videoUrl, mimeType, isSBT, onClose, onClick}: NftSuccessMessageProps) {
    const [isIOS, setIsIOS] = useState<boolean>(false);
    const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);

    useEffect(() => {
        const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
        setIsIOS(/iPad|iPhone|iPod/.test(userAgent));
    }, []);
    
    const videoPack = () => {
        if (isIOS) {
          return <video
          className="w-full h-full object-cover"
          controls
          autoPlay
          playsInline
          muted
          loop
          poster={videoUrl}
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        } else {
          if (!videoUrl) return null;
          return <video
          className="w-full h-full object-cover"
          controls
          autoPlay
          playsInline
          muted
          loop
          poster={videoUrl}
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      }};

    return (
        <div className={`${className} `}>
            <div className="relative">
                <header className="relative flex justify-center items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#FE9400] ">
                    <div className="text-[28px] text-center">
                        <span >CONGRATULATION!</span>     
                    </div>
                    <div className="absolute right-[20px] w-[21px] h-[29px] hover:cursor-pointer" onClick={onClose}>
                        <img src="/assets/cancel.svg" alt="cancel" />
                    </div>
                </header>
                <main className="flex flex-col justify-center items-center pt-[58px] pb-[30px] pl-[54px] pr-[54px] text-[24px] font-spline-sans-mono">
                    <div className="w-[145px] aspect-square relative">
                        {mimeType === 'video/mp4' && videoUrl ? (
                            videoPack()
                        ) : (
                            <img src={avatar} alt="avatar" />
                        )}
                        <div className="absolute top-0 left-0 w-[145px] aspect-square  flex justify-center items-center">
                            <img src="/assets/avatar-bg.png" alt="index" />
                        </div>
                    </div>
                    <p className="pt-[28px] font-spline-sans-mono">
                        You successfully created {isSBT ? 'SBT' : 'NFT'} #{index} from <span className="text-[#0099FE]">"{collectionName}"</span>  <br />
                    </p>
                    <div className="pt-[50px] w-full">
                        <Button 
                            className="w-full custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out" 
                            image="/assets/button.svg" 
                            text={`GO TO ${isSBT ? 'SBT' : 'NFT'}`}
                            onClick={() => {onClick()}}
                        />
                    </div>
                </main>

            </div>
        </div>
    )
}