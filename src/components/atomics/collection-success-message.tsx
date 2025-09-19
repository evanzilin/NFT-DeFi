import * as React from "react";
import Button from "./button";
import { getFileStorageUrlSync } from "@/utils/storage";

interface CollectionSuccessMessageProps {
  className?: string;
  collectionName: string;
  collectionImage: string;
  onClose: () => void;
  onClick: () => void;
}

export default function CollectionSuccessMessage({
  className,
  collectionName,
  collectionImage,
  onClose,
  onClick,
}: CollectionSuccessMessageProps) {
  return (
    <div className={`${className} `}>
      <div className="relative min-h-[541px]">
        <header className="relative flex justify-center items-center pl-[20px] pr-[20px] pt-[12px] pb-[12px] bg-[#FE9400] ">
          <div className="text-[28px] text-center">
            <span>CONGRATULATION!</span>
          </div>
          <div
            className="absolute right-[20px] w-[21px] h-[29px] hover:cursor-pointer"
            onClick={onClose}
          >
            <img src="/assets/cancel.svg" alt="cancel" />
          </div>
        </header>
        <main className="flex flex-col justify-center items-center pt-[28px] pb-[20px] pl-[54px] pr-[54px] text-[24px] ">
          <div className="w-[145px] aspect-square relative">
            <img src={getFileStorageUrlSync(collectionImage)} alt="avatar" />
            <div className="absolute top-0 left-0 w-[145px] aspect-square  flex justify-center items-center">
              <img src="/assets/avatar-bg.png" alt="index" />
            </div>
          </div>
          <div className="pt-[20px] font-spline-sans-mono text-center">
            <p>YOUR COLLECTION:</p>
            <p className="text-[24px] font-spline-sans-mono">
              "<span className="text-[#0099FE]">{collectionName}</span>"
            </p>
            <p>successfully created!</p>
            {/* <p className="pt-[20px]">
              Go to the collection page to complete customization
            </p> */}
          </div>
          <div className="pt-[40px] w-full">
            <Button
              className="w-full custom-aspect-320-63 text-[22px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
              image="/assets/button.svg"
              text="GO TO COLLECTION"
              onClick={() => {
                onClick();
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
