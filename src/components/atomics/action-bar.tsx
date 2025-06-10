import * as React from "react";

const ActionBar = ({ action, count, onClick }: {
    action: 'add' | 'remove';
    count: number;
    onClick: () => void;
  }) => {
    const label = action === 'add'
      ? 'ADD SELECTED TO WHITELIST'
      : 'REMOVE SELECTED FROM WHITELIST';
  
    return (
      <button
        onClick={onClick}
        className="w-full text-[20px] bg-primary-blue text-center  p-[10px] hover:opacity-80"
      >
        {label} ({count})
      </button>
    );
  }

export default ActionBar;