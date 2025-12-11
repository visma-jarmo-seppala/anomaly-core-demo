import React from 'react';
import { ChevronDown, MessageCircle, Box, ShoppingCart, Bell, HelpCircle, User } from 'lucide-react';
import NetvisorLogo from '../../netvisor-menu-logo-new.svg';

interface TopNavBarProps {
  onNavigateHome?: () => void;
  onNavigateToFlaggedTransactions?: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ onNavigateHome, onNavigateToFlaggedTransactions }) => {
  return (
    <header className="bg-[#0089d9] text-white">
      <div className="flex items-center justify-between px-4 h-[51px] text-sm font-light">
        <div className="flex items-center gap-2">
          <div
            onClick={onNavigateHome}
            className="flex items-center gap-2 font-bold text-lg tracking-tight cursor-pointer"
          >
            <img
              src={NetvisorLogo}
              className="flex-shrink-0"
              style={{
                width: '81px',
                height: 'auto'
              }}
              alt="Netvisor logo"
            />
          </div>

          <div className="bg-[#0078c3] px-3 py-1 rounded cursor-pointer hover:bg-[#006ba8] transition-colors">
            TEST EMMA MATIKAINEN TILITOIMISTO
          </div>

          <button className="bg-[#0078c3] px-2 py-1 rounded cursor-pointer hover:bg-[#006ba8] transition-colors flex items-center justify-center">
              <ChevronDown className="w-4 h-5 opacity-70" />
          </button>

          <div className="hidden md:block bg-[#0078c3] px-3 py-1 rounded">
            My Netvisor
          </div>

          <div
            onClick={onNavigateToFlaggedTransactions}
            className="hidden md:block cursor-pointer bg-[#0078c3] hover:bg-[#006ba8] px-3 py-1 rounded transition-colors"
          >
            Flagged transactions
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden md:flex items-center gap-4 text-xs font-medium">
            <div className="flex flex-col items-center cursor-pointer opacity-80 hover:opacity-100">
              <MessageCircle className="w-4 h-4 mb-[2px]" />
              <span>CHAT</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer opacity-80 hover:opacity-100">
              <Box className="w-4 h-4 mb-[2px]" />
              <span>NETBOXI</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer opacity-80 hover:opacity-100">
              <ShoppingCart className="w-4 h-4 mb-[2px]" />
              <span>STORE</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer opacity-80 hover:opacity-100">
              <Bell className="w-4 h-4 mb-[2px]" />
              <span>NOTIFICATIONS</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer opacity-80 hover:opacity-100">
              <HelpCircle className="w-4 h-4 mb-[2px]" />
              <span>HELP</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pl-4 border-l border-white/20">
            <div className="flex flex-col items-center">
              <User className="w-4 h-4" />
              <span className="text-xs">Jarmo</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
