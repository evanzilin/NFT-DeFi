import * as React from "react";
import { LeaderboardItemType } from "@/types/leader-board";
import { MenuType } from "@/types/leader-board";
import LeaderBoardTop from "@/components/molecules/leader-board/leader-board-top";
import LeaderBoardItem from "@/components/molecules/leader-board/leader-board-item";

interface LeaderBoardTableProps {
    data: LeaderboardItemType[];
    selectedMenu: MenuType;
}

export default function LeaderBoardTable({ data, selectedMenu }: LeaderBoardTableProps) {
    const formatValue = (value: number): string => {
        if (selectedMenu === 'sales quantity') {
            return value.toString();
        }
        return value.toFixed(2);
    };

    return (
        <div className="w-full mt-[30px]">
            <LeaderBoardTop
                className="w-full"
                selectedMenu={selectedMenu}
                bgColor="#FFD900"
                image={data[0].avatar || ''}
                name={data[0].name}
                rank={data[0].rank.toString()}
                value={formatValue(data[0].value)}
            />
            <div className="flex justify-center gap-[20px] pt-[26px]">
                <LeaderBoardTop
                    className="w-full"
                    bgColor="#C2C2C2"
                    image={data[1].avatar || ''}
                    name={data[1].name}
                    rank={data[1].rank.toString()}
                    value={formatValue(data[1].value)}
                    selectedMenu={selectedMenu}
                />
                <LeaderBoardTop
                    className="w-full"
                    bgColor="#DC9E3C"
                    image={data[2].avatar || ''}
                    name={data[2].name}
                    rank={data[2].rank.toString()}
                    value={formatValue(data[2].value)}
                    selectedMenu={selectedMenu}
                />
            </div>
            <div className="pt-[20px]">
                {data.slice(3).map((item) => (
                    <LeaderBoardItem
                        key={item.rank}
                        rank={item.rank}
                        name={item.name}
                        value={item.value}
                        address={item.address}
                        avatar={item.avatar}
                        selectedMenu={selectedMenu}
                    />  
                ))}
            </div>
        </div>
    );
}