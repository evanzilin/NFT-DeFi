import React from "react";

export const GetgemsIcon = ({ key, className }: { key?: string, className: string }) => {
    return (
        <div className={className} key={key}>
            <img src="/assets/getgems.svg" alt="getgems" />
        </div>
    )
}