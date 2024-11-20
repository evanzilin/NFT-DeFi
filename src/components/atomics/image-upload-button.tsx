import * as React from "react";

interface ImageUploadButton {
    className?: string;
    maxResolution?: { width: number; height: number };
    maxFileSize?: number;
    onFileSelect?: (file: File | null) => void;
}

export default function ImageUploadButton({ className, maxResolution, maxFileSize, onFileSelect }: ImageUploadButton) {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const validateImage = async (file: File): Promise<boolean> => {
        if (maxFileSize && file.size > maxFileSize * 1024) {
            alert('File size exceeds maximum limit');
            return false;
        }

        if (maxResolution) {
            return new Promise((resolve) => {
                const img = new Image();
                img.src = URL.createObjectURL(file);
                img.onload = () => {
                    URL.revokeObjectURL(img.src);
                    if (img.width > maxResolution.width || img.height > maxResolution.height) {
                        alert('Image dimensions exceed maximum resolution');
                        resolve(false);
                    }
                    resolve(true);
                };
            });
        }
        return true;
    };

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const isValid = await validateImage(file);
        if (isValid) {
            onFileSelect?.(file);
        } else {
            onFileSelect?.(null);
        }
        
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div 
            className={`${className} hover:cursor-pointer`} 
            onClick={() => fileInputRef.current?.click()}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
            />
            <div className="w-[46px] h-[41px]">
                <img src="/assets/upload-icon.svg" alt="Upload Icon" />
            </div>
            <div className="flex flex-col items-center text-[13px] font-spline-sans-mono pt-[5px]">
                <span className="line-height-1">{maxResolution?.width}x{maxResolution?.height}</span>
                <span className="line-height-1"> {maxFileSize ? `<${maxFileSize}Kb` : ''}</span>
            </div>
        </div>
    );
}