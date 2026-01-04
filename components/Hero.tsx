
import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] sm:h-screen sm:min-h-[700px] flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
      <div
        className="absolute inset-0 bg-cover bg-center animate-kenburns"
        style={{ backgroundImage: "url('https://res.cloudinary.com/dnmpt5bel/image/upload/v1767526247/S__412286984_endnka.jpg')" }}
      ></div>
      <div className="relative z-20 text-center p-4">
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 drop-shadow-lg leading-tight whitespace-nowrap" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 700 }}>
          肉を、かぶりつけ。
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl font-semibold mt-6" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          ― まるでステーキのようなハンバーガー ―
        </p>
        <a href="#about" className="mt-12 inline-block bg-yellow-400 text-[#1E3A2B] font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-500 transition-transform transform hover:scale-105 duration-300 shadow-lg">
          こだわりを見る
        </a>
      </div>
    </section>
  );
};

export default Hero;