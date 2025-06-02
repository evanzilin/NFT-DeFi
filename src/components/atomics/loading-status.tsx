import * as React from "react";
import { useState, useEffect } from "react";

interface LoadingStatusProps {
    className?: string;
    status: string;
    text: string[];
}

const LoadingStatus = ({ status, text, className }: LoadingStatusProps) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    useEffect(() => {
        if (currentTextIndex < text.length - 1) {
            const interval = setInterval(() => {
                setCurrentTextIndex((prevIndex) => 
                    Math.min(prevIndex + 1, text.length - 1)
                );
            }, 3000);

            return () => clearInterval(interval);
        }
    }, [currentTextIndex, text]);

    return (
        <div className={`${className} fixed top-0 left-0 w-full h-[100vh] z-[100] flex justify-center items-center`}>
            <div className="flex flex-col gap-[30px] max-w-[430px] px-[30px] items-center justify-center">
                <img 
                    className="w-[77px] h-[77px]"
                    src="/assets/loading-avatar.gif" alt="loading" 
                />
                <span className="text-[24px] text-center">{text[currentTextIndex]}</span>
            </div>
        </div>
    );
}

export default LoadingStatus;
