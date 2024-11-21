import * as React from "react";
import Button from "./button";

interface HelpProps {
    className?: string;
    title: string;
    description: string;
    onClose: () => void;
    onOk: () => void;
}

export default function Help({className, title, description, onClose, onOk}: HelpProps) {
    return (
        <div className={`${className}`}>
            <header className="flex justify-center items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#0099FE] ">
                <div className="text-[33px]">
                    <span >INFORMATION</span>     
                </div>
                <div className="w-[29px] h-[29px] hover:cursor-pointer" onClick={onClose}>
                    <img src="/assets/cancel.svg" alt="cancel" />
                </div>
            </header>
            <main className="pt-[28px] pb-[28px] pl-[54px] pr-[54px]">
                <h1 className="text-[28px] text-[#0099FE] font-spline-sans-mono">{title}</h1>
                <p className="text-[21px] font-spline-sans-mono">
                    {description}
                </p>
                <Button    
                    className="w-full  custom-aspect-320-63 text-[16px] py-[50px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out" 
                    image="/assets/upload-button.svg" 
                    text="OK" 
                    onClick={() => {onOk()}}
                />
            </main>
        </div>
    )
}