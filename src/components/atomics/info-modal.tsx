import React from "react";
import CancelButton from "./cancel-button";
import Button from "./button";
import { OwnerState } from "@/types/owner-edit";
import { ItemFileData } from "@/types";

interface InfoModalProps {
  onClose: () => void;
  ownerData: OwnerState;
  address: string;
}

export const InfoModal = ({ onClose, ownerData, address }: InfoModalProps) => {
  const creationDate = ownerData.extendInfo?.date_created
    ? new Date(ownerData.extendInfo.date_created).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      })
    : "N/A";

  const [itemDataAvatar, setItemDataAvatar] =
    React.useState<ItemFileData | null>(null);
  const [itemDataBackground, setItemDataBackground] =
    React.useState<ItemFileData | null>(null);

  React.useEffect(() => {
    const itemUrlAvatar = ownerData.extendInfo?.avatar_data_url;
    const itemUrlBg = ownerData.extendInfo?.background_data_url;
    if (itemUrlAvatar) {
      fetch(itemUrlAvatar)
        .then(res => res.json())
        .then(res => {
          setItemDataAvatar(res);
        })
        .catch(console.error);
    }
    if (itemUrlBg) {
      fetch(itemUrlBg)
        .then(res => res.json())
        .then(res => {
          setItemDataBackground(res);
        })
        .catch(console.error);
    }
  }, [ownerData.extendInfo]);

  return (
    <div className="flex flex-col bg-black text-white">
      <div className="flex justify-between items-center px-[20px] py-[12px] bg-primary-blue w-full ">
        <span className="text-[33px]">INFORMATION</span>
        <CancelButton 
          className="absolute right-[20px] w-[29px] h-[29px]" 
          color="white" 
          onClick={onClose} 
        />
      </div>

      <div className="flex flex-col w-full overflow-y-auto mt-[20px] p-[20px] text-white">
        <div className="flex flex-col  text-[24px]">
          <div className="flex gap-[10px]">
            <span>LEVEL:</span>
            <span className="font-spline-sans-mono">{ownerData.extendInfo?.experience?.level}</span>
          </div>
          {ownerData.extendInfo?.background_index_in !== null ? (
            <>
              <div className="flex gap-[10px]">
                <span>BACKGROUND:</span>
                <span className="font-spline-sans-mono">NFT</span>
              </div>
              <div className="flex gap-[10px] text-[14px] text-gray-400">
                <span className="font-spline-sans-mono">Number:</span>
                <span className="font-spline-sans-mono">
                  #{ownerData.extendInfo?.background_index_in}
                </span>
              </div>
              {itemDataBackground && (
                <div className="text-[14px] text-gray-400">
                  {itemDataBackground.attributes.map((item, index) => {
                    return (
                      <div
                        className="font-spline-sans-mono"
                        key={index}
                      >{`${item.trait_type}: ${item.value}`}</div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="flex gap-[10px]">
              <span>BACKGROUND:</span>
              <span className="font-spline-sans-mono">Custom</span>
            </div>
          )}
          {ownerData.extendInfo?.avatar_data_url !== null ? (
            <>
              <div className="flex gap-[10px]">
                <span>AVATAR:</span>
                <span className="font-spline-sans-mono">NFT</span>
              </div>
              <div className="flex gap-[10px] text-[14px] text-gray-400">
                <span className="font-spline-sans-mono">Number:</span>
                <span className="font-spline-sans-mono">
                  #{ownerData.extendInfo?.avatar_index_in}
                </span>
              </div>

              {itemDataAvatar && (
                <div className="text-[12px] text-gray-400">
                  {itemDataAvatar.attributes.map((item, index) => {
                    return (
                      <div
                        className="font-spline-sans-mono"
                        key={index}
                      >{`${item.trait_type}: ${item.value}`}</div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="flex gap-[10px]">
              <span>AVATAR:</span>
              <span className="font-spline-sans-mono">Custom</span>
            </div>
          )}
          <div className="flex gap-[10px]">
            <span>REFERRALS:</span>
            <span className="font-spline-sans-mono">
              {ownerData.extendInfo?.referral_count}
            </span>
          </div>

          <div className="flex gap-[10px] text-gray-400">
            <span className="font-spline-sans-mono">Creation Date:</span>
            <span className="font-spline-sans-mono">{creationDate}</span>
          </div>
        </div>

        <div className="flex justify-center items-center pt-[40px] pb-[50px]">
          <Button
            className="custom-aspect-320-63 text-[24px] hover:cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
            image="/assets/button.svg"
            text="OK"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
};
