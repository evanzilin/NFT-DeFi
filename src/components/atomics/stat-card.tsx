import * as React from "react";
interface StatCardProps {
    className?: string;
    title: string;
    value: number;
    subtitle: string;
  }
  
  export default function StatCard ({className, title, value, subtitle }: StatCardProps) {
    return (
        <div className={`${className} flex flex-col items-center justify-center`}>
            <span className="text-[24px] text-[#0099FE]">{title}</span>
            <span className="text-[32px]">{value}</span>
            <span className="text-[16px] text-[#0099FE]">{subtitle}</span>
        </div>
    )
}   

