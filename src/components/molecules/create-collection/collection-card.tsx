import * as React from "react";
interface  CollectionCardType {
    className: string,
    image: string
    name: string
    value: number
    totalMintCount: number
    currentMintedCount: number
}

export default function CollectionCard({className, image, name, value, totalMintCount, currentMintedCount }: CollectionCardType) {
    // Format name to show first 6 chars, ... and last 3 chars
    const formatName = (name: string) => {
        if (name.length <= 9) return name;
        return `${name.slice(0, 4)}...${name.slice(-3)}`;
    };

    return (
        <div className={className}>
            <div className="w-full aspect-square">
                <img src={image} alt={name} />
            </div>
            <h1 className='font-silkscreen text-[20px] text-black'>{formatName(name)}</h1>
            <p className='font-silkscreen text-[20px] --bold text-[#0099FE]'>{value} TON</p>
            <p className='font-spline-sans-mono text-[16px] text-black'>{currentMintedCount}/{totalMintCount}</p>
        </div>
    )
}