import * as React from "react";
import { CiSearch } from "react-icons/ci";

interface SearchInputType {
    className?: string;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
}

export default function SearchInput({className, placeholder, value, onChange}: SearchInputType) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    return (
        <div className={`${className}  flex gap-[11px] pt-[7px] pb-[7px] pl-[12px] pr-[12px] border-[#4E4E4E] border-[2px] focus:border-[#333333] transition-all duration-300 duration-300`}>
            <CiSearch className="text-[#4E4E4E] w-[18px] h-[18px]" />
            <input  
                type="text" 
                placeholder={placeholder}
                value={value || ""}
                onChange={handleChange}
                className='w-full text-[#4E4E4E] placeholder-[#4E4E4E] text-[12px] bg-transparent outline-none font-archivo' 
            /> 
        </div>
    )
}