
import React from 'react';
import type { Burger } from '../types';

interface MenuItemProps {
  burger: Burger;
}

const MenuItem: React.FC<MenuItemProps> = ({ burger }) => {
  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <div className="relative">
        <img src={burger.imageUrl} alt={burger.name} className="w-full h-48 object-cover" />
        <div className={`absolute top-0 right-0 m-2 text-white font-bold text-xs py-1 px-3 rounded-full ${burger.highlightColor}`}>
          おすすめ
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[#1E3A2B]">{burger.name}</h3>
        <p className="text-gray-600 mt-2 flex-grow">{burger.description}</p>
        <div className="mt-4 text-right">
          <span className="text-2xl font-bold text-red-600">¥{burger.price.toLocaleString()}</span>
          <span className="text-sm text-gray-500 ml-1">(税込)</span>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
