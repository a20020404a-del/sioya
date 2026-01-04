
import React from 'react';
import type { Burger } from './types';

export const MENU_ITEMS: Burger[] = [
  {
    name: "しおやバーガー",
    description: "店の名を冠した看板メニュー。肉汁あふれる特製パティと新鮮野菜を、こだわりのバンズで挟んだ至高の一品です。",
    price: 1000,
    imageUrl: "https://res.cloudinary.com/dnmpt5bel/image/upload/v1767526479/S__412286989_erjsyz.jpg",
    highlightColor: "bg-yellow-400",
  },
  {
    name: "しおやチーズバーガー",
    description: "濃厚なチェダーチーズがとろける、チーズ好きにはたまらないバーガー。パティとのコンビネーションが絶品。",
    price: 1200,
    imageUrl: "https://res.cloudinary.com/dnmpt5bel/image/upload/v1767526556/S__412286986_zsvp7j.jpg",
    highlightColor: "bg-orange-400",
  },
  {
    name: "男体山トリプルバーガー",
    description: "しおやバーガーの頂点！3段重ねのパティがそびえ立つ、ボリューム満点のド迫力バーガー。挑戦者求む！",
    price: 1800,
    imageUrl: "https://res.cloudinary.com/dnmpt5bel/image/upload/v1767526622/S__412286984_ttl5fx.jpg",
    highlightColor: "bg-red-500",
  },
];

export const BurgerLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#1E3A2B" stroke="white" strokeWidth="4"/>
    <path d="M25 60C25 55 35 52 50 52C65 52 75 55 75 60" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    <path d="M20 48H80" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    <path d="M25 35C25 42 35 45 50 45C65 45 75 42 75 35" stroke="white" strokeWidth="6" strokeLinecap="round"/>
  </svg>
);

export const MapPinIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M11.54 22.35a.75.75 0 01-1.08 0l-6.25-6.25a.75.75 0 010-1.08l10.5-10.5a.75.75 0 011.08 0l6.25 6.25a.75.75 0 010 1.08l-10.5 10.5zM12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" />
    </svg>
);

export const ClockIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
    </svg>
);

export const PhoneIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.279-.087.431l4.258 7.373c.077.152.25.18.431.087l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.819V19.5a3 3 0 01-3 3h-2.25C6.55 22.5 1.5 17.45 1.5 10.75V8.5aa3 3 0 013-3H6" clipRule="evenodd" />
    </svg>
);
