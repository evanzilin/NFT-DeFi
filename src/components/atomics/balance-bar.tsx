import * as React from "react";

const BalanceBar = ({ count, onClick }: {
    count: number;
    onClick: () => void;
  }) => {

    const label = `CLAIM ESTIMATE \n BALANCE: ${count} TON`;
  
    return (
      <button
        onClick={onClick}
        className="w-full text-[20px] bg-primary-blue text-center  py-[10px] px-[15px] hover:opacity-80"
      >
        {label}
      </button>
    );
  }

export default BalanceBar;