import React, { useState } from "react";
import StarSendButton from "./star-send-button";
import Star from "./star";
import StarProgressBar from "./star-progress-bar";

interface StarVoteProps {
    className?: string;
    onClose: () => void;
    onClick: (rating: number) => void;
}

const StarVote = ({ className, onClose, onClick }: StarVoteProps) => {
    const [rating, setRating] = useState(50);
    const [hoverRating, setHoverRating] = useState(0);

    return (
        <div className={className} >
            <div className="relative bg-black">
                <header className="relative flex justify-start items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#0099FE] ">
                    <div className="text-[33px]">
                        <span >Vote</span>
                    </div>
                    <div className="absolute right-[20px] w-[29px] h-[29px] hover:cursor-pointer" onClick={onClose}>
                        <img src="/assets/cancel.svg" alt="cancel" />
                    </div>
                </header>
                <main className="flex flex-col justify-center items-center pt-[25px] pb-[30px] pl-[54px] pr-[54px] text-[24px]">
                  
                  <StarProgressBar progress={rating} setProgress={setRating} />
                  <div className="text-[24px] flex text-center font-spline-sans-mono py-[30px]">
                    <span>
                      Choose how many Stars you want to give
                    </span>
                  </div>
                 
                    <StarSendButton
                        className="w-full custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
                        image="/assets/button.svg"
                        text={`SEND`}
                        stars={Math.round(rating*100)}  
                        onClick={() => onClick(rating)}
                    />
               
                </main>
            </div>
        </div>
    )
}

export default StarVote;
