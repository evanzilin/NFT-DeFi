import * as React from "react";

type Tab = 'eligible' | 'requests' | 'listed';

const TabSwitcher = ({ active, onChange }: {
  active: Tab;
  onChange: (tab: Tab) => void;
}) => {
  const tabs: Tab[] = ['eligible', 'requests', 'listed'];
  return (
    <div className="flex justify-between mb-2">
      {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`flex-1 py-[10px] text-[22px] uppercase  ${ (tab === 'eligible' ? 'bg-primary-blue' : tab === 'listed' ? 'bg-green-500' : 'bg-primary-gray') }
            ${tab == active && 'border-b-4 border-light-gray'}
            `}
          >
            {tab.toUpperCase()}
          </button>
      ))}
    </div>
  );
}

export default TabSwitcher;
