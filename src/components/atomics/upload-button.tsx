import * as React from "react";
import CancelButton from "./cancel-button";

type Props = {
    className?: string;
    maxResolution?: { width: number; height: number };
    maxFileSize?: number; 
    text?: string;
    onUpload?: (file: File) => void;
    onRemove?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function UploadButton({ 
    className,
    maxResolution, 
    maxFileSize,
    text,
    onUpload,
    onRemove
}: Props) {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Check file size
        if (maxFileSize && file.size > maxFileSize * 1024) {
            alert(`File size must be less than ${maxFileSize } KB`);
            return;
        }

        // Check image resolution
        if (maxResolution) {
            const img = new Image();
            const imageUrl = URL.createObjectURL(file);
            
            img.onload = () => {
                if (img.width > maxResolution.width || img.height > maxResolution.height) {
                    URL.revokeObjectURL(imageUrl);
                    alert(`Image resolution must be less than ${maxResolution.width}x${maxResolution.height}`);
                    return;
                }
                setSelectedImage(imageUrl);
                onUpload?.(file);
            };
            
            img.src = imageUrl;
        } else {
            setSelectedImage(URL.createObjectURL(file));
            onUpload?.(file);
        }
    };

    const handleCancelClick = (e: React.MouseEvent<HTMLElement>) => {
        e.stopPropagation();
        
        if (selectedImage) {
            URL.revokeObjectURL(selectedImage);
            setSelectedImage(null);
            onRemove?.();
        }
    };

    return (
        <div className={`${className}`} >
            <div className="relative hover:cursor-pointer w-full aspect-square flex justify-center items-center hover:scale-105 transition-transform duration-300 ease-in-out" 
                onClick={() => {fileInputRef.current?.click(); }}>
                {selectedImage ? (
                    <>
                        <img 
                            src={selectedImage} 
                            alt="Uploaded preview" 
                            className="w-full h-full object-cover opacity-[40%]"
                        /> 
                        <div className="absolute top-0 left-0 w-full h-full">
                            <img src="/assets/avatar-bg.png" alt="Delete Icon" />
                        </div>
                        <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                            <img src="/assets/check-icon.svg" alt="Check Icon" />
                        </div>
                        <CancelButton 
                            className="absolute top-[-12px] right-[-12px]"
                            color="#FF0000"
                            onClick={(e) => handleCancelClick(e)}
                        />
                    </>
                ) : (
                    <>
                        <img src="/assets/upload-button.svg" alt="Upload Button" />
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileUpload}
                        />
                        <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col justify-center items-center">
                            <div className="w-[46px] h-[41px]">
                                <img src="/assets/upload-icon.svg" alt="Upload Icon" />
                            </div>
                            <div className="flex flex-col items-center text-[13px] font-spline-sans-mono pt-[5px]">
                                <span className="line-height-1">{maxResolution?.width}x{maxResolution?.height}</span>
                                <span className="line-height-1"> {maxFileSize ? `<${maxFileSize}Kb` : ''}</span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="flex justify-center items-center text-[20px] pt-[10px]">
                <span className={`text-sm ${selectedImage ? 'text-[#484848]' : ''}`}>{text}</span>
            </div>

        </div>
    )
}