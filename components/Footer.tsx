
import React from 'react';
import { BurgerLogo } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-[#1E3A2B] text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center items-center space-x-4 mb-4">
          <BurgerLogo className="h-12 w-12" />
          <span className="text-3xl font-bold">SHIOYA BURGER</span>
        </div>
        <p className="mt-4 text-gray-300">
          手作りの温もり、本物のおいしさ。
        </p>
        <div className="mt-8 border-t border-gray-600 pt-8">
          <p className="text-sm text-gray-400">
            &copy; 2024 SHIOYA BURGER. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
