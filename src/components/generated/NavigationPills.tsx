import React, { useState } from 'react';
type NavItem = {
  label: string;
  href: string;
  active?: boolean;
};
type NavigationPillsProps = {
  items?: NavItem[];
  onItemClick?: (index: number, href: string) => void;
};
const defaultItems: NavItem[] = [{
  label: 'Flagged transactions',
  href: '#',
  active: true
}, {
  label: 'Transaction rules',
  href: '#'
}];

// @component: NavigationPills
export const NavigationPills = ({
  items = defaultItems,
  onItemClick
}: NavigationPillsProps) => {
  const [activeIndex, setActiveIndex] = useState(() => {
    const active = items.findIndex(item => item.active);
    return active >= 0 ? active : 0;
  });
  const handleClick = (index: number, href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveIndex(index);
    onItemClick?.(index, href);
  };

  // @return
  return <ul className="list-none bg-white border-t-[1.8px] border-t-[#0089d9] border border-[#dddddd] rounded-[3px] p-[9px] m-0 w-full">
      {items.map((item, index) => <li key={index} className="text-xs leading-[18px] inline-block rounded-[3px] p-0 m-0">
          <a href={item.href} onClick={e => handleClick(index, item.href, e)} className={`
              text-xs leading-[18px] cursor-pointer inline-block border rounded-[3px] 
              px-[9px] py-[2.2px] m-[2.2px_9px_2.2px_9px] transition-all duration-150 ease-in-out
              ${activeIndex === index ? 'text-white bg-[#0089d9] border-[#0089d9]' : 'text-[#0089d9] bg-white border-white hover:bg-[#f5f5f5]'}
            `}>
            {item.label}
          </a>
        </li>)}
    </ul>;
};