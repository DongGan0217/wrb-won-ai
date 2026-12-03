import React from 'react';
import { HomeTabId } from '../../types/agent';

interface BottomTabBarProps {
  activeTab: HomeTabId;
  onSelectTab: (tab: HomeTabId) => void;
}

const TABS: { id: HomeTabId; label: string; iconSrc: string }[] = [
  { id: 'products', label: '상품', iconSrc: './woori-assets/icons/main_products.svg' },
  { id: 'assets', label: '자산·소비', iconSrc: './woori-assets/icons/main_assets.svg' },
  { id: 'home', label: '홈', iconSrc: './woori-assets/icons/main_home.svg' },
  { id: 'stock', label: '주식', iconSrc: './woori-assets/icons/main_stock.svg' },
  { id: 'benefits', label: '혜택', iconSrc: './woori-assets/icons/main_benefits.svg' },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="우리WON뱅킹 하단 탭바"
      className="shrink-0 min-h-[58px] pb-[env(safe-area-inset-bottom)] w-full bg-white border-t border-[#ECECEC] px-1 flex items-center justify-around z-[50]"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className="flex-1 h-full flex flex-col items-center justify-center gap-[2px] cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-[24px] h-[24px] flex items-center justify-center">
              {tab.id === 'home' && isActive ? (
                /* Verified Solid Active Blue Home Icon matching Fold8 Screenshot (#2589F4) */
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <path
                    d="M3 11.15C3 9.72 3.76 8.4 5 7.68L12 3.65C13.24 2.94 14.76 2.94 16 3.65L23 7.68C24.24 8.4 25 9.72 25 11.15V21C25 23.21 23.21 25 21 25H7C4.79 25 3 23.21 3 21V11.15Z"
                    fill="#2589F4"
                  />
                  <circle cx="14" cy="15.8" r="2.1" fill="#FFFFFF" />
                </svg>
              ) : (
                <img
                  src={tab.iconSrc}
                  alt={tab.label}
                  className="w-[24px] h-[24px] object-contain"
                  style={
                    isActive
                      ? {
                          filter:
                            'brightness(0) saturate(100%) invert(42%) sepia(93%) saturate(1870%) hue-rotate(194deg) brightness(99%) contrast(95%)',
                        }
                      : undefined
                  }
                />
              )}
            </div>
            <span
              className="text-[10.5px] leading-[13px] tracking-[-0.01em]"
              style={{
                color: isActive ? '#2589F4' : 'rgba(2, 12, 21, 0.72)',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
