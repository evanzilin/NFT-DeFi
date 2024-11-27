import React from "react";

interface OwnerNFTCardProps {
    className?: string;
    price: number;
    image: string;
    id: string;
    name: string;
    ownerAddress: string;
}

const OwnerNFTCard = ({ className, image, id, name, price, ownerAddress }: OwnerNFTCardProps) => {
    return (
        <div className={`${className} flex flex-col items-center justify-center`}>
            <img src={image} alt={name} className="w-full aspect-square" />
            <div className="flex flex-col w-full">
                <div className="flex justify-between">
                    {name.length   > 7 ? (
                        <>
                            <p className="text-[12px] w-[calc(100%-10px)] truncate">{name.slice(0, -3)}</p>
                            <p className="text-[12px]">{name.slice(-3)}</p>
                        </>
                    ) : (
                        <p className="text-[12px]">{name}</p>
                    )}
                </div>
                <p className="text-[12px]">#{id}</p>
                <p className="text-[10px]">MINTED FOR:</p>
                <div className="flex justify-between font-spline-sans-mono text-[#0099FE] text-[10px] ">
                    {price} ton
                </div>
            </div>
        </div>
    )
}

export default OwnerNFTCard;