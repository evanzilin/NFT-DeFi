import React, { useEffect, useRef, useState } from 'react';
import ReactCrop, { Crop } from 'react-image-crop';
import CancelButton from './cancel-button';
import Button from './button';

interface CropImageModalProps {
    image: string;
    title: string;
    onClose: () => void;
    onApply: (file: File) => void;
}

function CropImageModal({ image, title, onClose, onApply }: CropImageModalProps) {
    const [crop, setCrop] = useState<Crop>({
        unit: 'px',
        width: title === 'BACKGROUND' ? Math.min(window.innerWidth, 430) : 150,
        height: title === 'BACKGROUND' ? (Math.min(window.innerWidth, 430) * 9/16) : 150,
        x: 0,
        y: 0
    });

    useEffect(() => {
        const img = new Image();
        img.src = image;
    }, [image, title]);

    const [completedCrop, setCompletedCrop] = useState<Crop>({
        unit: 'px',
        width: title === 'BACKGROUND' ? Math.min(window.innerWidth, 430) : 150,
        height: title === 'BACKGROUND' ? (Math.min(window.innerWidth, 430) * 9/16) : 150,
        x: 0,
        y: 0
    });
    const [scale, setScale] = useState(1);
    const imgRef = useRef<HTMLImageElement>(null);

    console.log(scale, "scale", imgRef.current?.naturalWidth, "naturalWidth", imgRef.current?.naturalHeight, "naturalHeight", imgRef.current?.width, "width", imgRef.current?.height, "height");


    const getCroppedImg = (image: HTMLImageElement, crop: Crop, scale: number): Promise<File> => {
        const canvas = document.createElement('canvas');
        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        console.log(scaleX, "scaleX", scaleY, "scaleY", scale, "scale");
        canvas.width = crop.width ?? 0;
        canvas.height = crop.height ?? 0;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            throw new Error('No 2d context');
        }

        ctx.drawImage(
            image,
            (crop.x ?? 0) * scaleX,
            (crop.y ?? 0) * scaleY,
            (crop.width ?? 0) * scaleX,
            (crop.height ?? 0) * scaleY,
            0,
            0,
            crop.width ?? 0,
            crop.height ?? 0
        );

        return new Promise((resolve) => {
            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(new File([blob], 'cropped-image.jpg', { type: 'image/jpeg' }));
                }
            }, 'image/jpeg');
        });
    };

    const handleApply = async () => {
        if (completedCrop?.width && completedCrop?.height && imgRef.current) {
            try {
                const croppedImage = await getCroppedImg(imgRef.current, completedCrop, scale);
                onApply(croppedImage);
            } catch (e) {
                console.error(e);
            }
        }
    };

    return (
        <div className="bg-black bg-opacity-50 flex items-center justify-center w-full max-w-[430px] mx-auto">
            <div className="bg-black w-full">
                <div className="flex justify-between items-center px-[20px] py-[10px] bg-[#0099FE] w-full relative">
                    <span className="text-[26px]">CROP IMAGE</span>
                    <CancelButton onClick={onClose} />
                </div>
                <div 
                  className="overflow-hidden"
                  onWheelCapture={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const delta = e.deltaY;
                    const newScale = scale + (delta > 0 ? -0.1 : 0.1);
                    setScale(Math.max(0.5, Math.min(3, newScale)));
                }}>
                    <ReactCrop
                        crop={crop}
                        onChange={(_, percentCrop) => setCrop(percentCrop)}
                        onComplete={(c) => setCompletedCrop(c)}
                        aspect={title === 'BACKGROUND' ? 16/9 : 1}
                        locked={false}
                        className="w-full h-full"
                    >
                        <img
                            ref={imgRef}
                            src={image}
                            alt="Crop me"
                            className="w-full h-full object-contain"
                            style={{ transform: `scale(${scale})` }}
                        />
                    </ReactCrop>
                </div>
                <div className="flex justify-center items-center px-[50px] pb-[30px]">
                    <Button
                        className="w-full custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
                        image="/assets/button.svg"
                        text="APPLY"
                        onClick={handleApply}
                    />
                </div>
            </div>
        </div>
    );
}

export default CropImageModal;
