import React from 'react';
import CancelButton from './cancel-button';
import Button from './button';
import { OwnerState } from '@/types/owner-edit';

interface InfoModalProps {
  onClose: () => void;
  ownerData: OwnerState;
  address: string;
}

export const InfoModal = ({ onClose, ownerData, address }: InfoModalProps) => {
  const creationDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit'
  });
  const level = 86;
  const referrals = 10000;



  return (
    <div className="flex flex-col bg-black text-white">
      <div className="flex justify-between items-center p-[20px] bg-primary-blue w-full ">
        <span className="text-[33px]">INFORMATION</span>
        <CancelButton
          onClick={onClose}
          color="white"
        />
      </div>

      <div className="flex flex-col w-full h-full overflow-y-auto mt-[20px] p-[20px] text-white">
        <div className="flex flex-col space-y-[16px] text-[24px]">
          <div className="flex justify-between">
            <span>LEVEL:</span>
            <span className="font-spline-sans-mono">{level}</span>
          </div>
          
          <div className="flex justify-between">
            <span>BACKGROUND:</span>
            <span className="font-spline-sans-mono">Custom</span>
          </div>
          
          <div className="flex justify-between">
            <span>AVATAR:</span>
            <span className="font-spline-sans-mono">Custom</span>
          </div>
          
          <div className="flex justify-between">
            <span>REFERRALS:</span>
            <span className="font-spline-sans-mono">{referrals}</span>
          </div>
          
          <div className="flex justify-between text-gray-400">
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