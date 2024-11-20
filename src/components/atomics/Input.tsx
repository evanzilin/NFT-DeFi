import * as React from "react";

interface InputType {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  essential?: boolean;
  type?: string;
}

export default function Input({ 
  className, 
  placeholder, 
  value, 
  onChange, 
  label, 
  essential, 
  type 
}: InputType) {
    return (
        <div className={className}>
            <div className="relative text-[24px] text-center pb-[10px]">
                {essential && <span className="text-[#FF0000]">*</span>}
                {label}
                {label && (
                    <div className="absolute right-0 top-0">
                        <span className="text-[#0099FE]">?</span>
                    </div>
                )}
            </div>
            <input  
                className="w-full h-[40px] p-[10px] bg-[#232323] outline-none text-center text-[20px] font-spline-sans-mono placeholder-[#606060]" 
                placeholder={placeholder} 
                type={type}
                value={value} 
                onChange={onChange} />
        </div>      
    )
}