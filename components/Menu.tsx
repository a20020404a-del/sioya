
import React from 'react';
import { MENU_ITEMS } from '../constants';
import MenuItem from './MenuItem';

const Menu = () => {
  return (
    <section id="menu" className="py-20 sm:py-28" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/wood-pattern.png')", backgroundColor: '#f3e9d2'}}>
        <div className="absolute inset-0 bg-red-50 h-full opacity-50" style={{backgroundImage: 'linear-gradient(#DC2626 1px, transparent 1px), linear-gradient(to right, #DC2626 1px, #f3e9d2 1px)', backgroundSize: '20px 20px'}}></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E3A2B]">自慢のメニュー</h2>
          <div className="mt-4 h-1.5 w-24 bg-red-500 mx-auto"></div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <MenuItem key={index} burger={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
