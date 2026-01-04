import React from 'react';
import { MapPinIcon, ClockIcon, PhoneIcon } from '../constants';

// FIX: Extracted the inline props type into a separate type alias.
// This improves readability and can help TypeScript's type inference,
// resolving the incorrect "Property 'children' is missing" error.
type InfoItemProps = { 
  icon: React.ReactNode; 
  title: string; 
  // FIX: Made the 'children' prop optional to resolve an incorrect TypeScript error
  // where the prop was not being detected when passed between component tags.
  children?: React.ReactNode 
};

const InfoItem = ({ icon, title, children }: InfoItemProps) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 text-red-500">{icon}</div>
    <div>
      <h4 className="text-xl font-bold text-[#1E3A2B]">{title}</h4>
      <p className="text-gray-700 mt-1">{children}</p>
    </div>
  </div>
);

const Location = () => {
  return (
    <section id="location" className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E3A2B]">アクセス</h2>
          <div className="mt-4 h-1.5 w-24 bg-red-500 mx-auto"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-stone-100 p-8 rounded-lg shadow-inner">
          <div className="space-y-8">
            <InfoItem icon={<MapPinIcon className="w-8 h-8" />} title="住所">
              〒329-2441 栃木県塩谷郡塩谷町船生３７３３−１
            </InfoItem>
            <InfoItem icon={<ClockIcon className="w-8 h-8" />} title="営業時間">
              月〜金: 10:30 - 15:00<br />
              土日: 10:00 - 15:00
            </InfoItem>
            <InfoItem icon={<PhoneIcon className="w-8 h-8" />} title="電話番号">
              0X0-1234-5678
            </InfoItem>
          </div>
          <div className="h-80 lg:h-full w-full rounded-lg overflow-hidden shadow-lg">
             <img 
              src="https://res.cloudinary.com/dnmpt5bel/image/upload/v1767529833/S__412286991_km7dw3.jpg" 
              alt="しおやバーガーの店舗外観"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;