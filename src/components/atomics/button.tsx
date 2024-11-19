import * as React from "react";
interface  ButtonType  {
    className: string;
    image: string;
    text: string;
}

export default function Button({ className, image, text, disabled, onClick }: ButtonType & { disabled?: boolean, onClick?: () => void }) {
    return (
        <div 
            className={`${className} relative ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
            onClick={disabled ? undefined : onClick}
        >
            <img    
                src={image} 
                alt="button-image" 
                className="w-full h-full object-contain"
            />
            <p className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                {text}
            </p>
        </div>
    )
} 