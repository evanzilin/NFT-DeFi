import * as React from "react";

interface MintButtonType {
    className: string;
    price: number;
    onClick: () => void;
}

export default function MintButton({ className, price, onClick }: MintButtonType) {
    return (
        <div className={`${className} relative`}>
            <img src="/assets/mint-button.svg" alt="mint" />
            <div className="absolute w-full top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] flex flex-col items-center justify-center">
                <span className="text-[30px] line-height-1">MINT NFT</span>
                <span className="text-[24px] line-height-1">FOR</span>
                <span className="text-[24px] line-height-1">{price} TON</span>
            </div>
            
        </div>
    )
}

