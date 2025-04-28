import * as React from "react";
import { useState, useEffect } from "react";

export default function CreateCollectionButton({ 
    className, 
    onClick 
}: { 
    className: string;
    onClick?: () => void;
}) {
    const [isBlinking, setIsBlinking] = useState(false);

    useEffect(() => {
        const startBlink = () => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 700);
        };

        const intervalTimer = setInterval(() => {
            startBlink();
        }, 3000);

        return () => {
            clearInterval(intervalTimer);
        };
    }, []);

    return (
        <div 
            onClick={onClick}
            className={`${className} left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square bg-transparent flex items-center justify-center relative hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out`}
        >
            {isBlinking ? (
                <video className="w-full h-full" autoPlay muted>
                    <source src="/assets/create_collection_button_blink.webm" type="video/webm" />
                </video>
            ) : (
                <img src={"/assets/create-collection-button.svg"} alt="Create Collection" />
            )}
            <div className="font-silkscreen flex flex-col text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <p className="text-[32px]">CREATE</p>
                <p className="text-[19px]">COLLECTION</p>
            </div>
        </div>
    )
}