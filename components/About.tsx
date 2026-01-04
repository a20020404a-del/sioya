
import React from 'react';

// FIX: Made the 'children' prop optional to resolve an incorrect TypeScript error
// where the prop was not being detected when passed between component tags.
const CommitmentItem = ({ icon, title, children }: { icon: string, title: string, children?: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300 h-full flex flex-col">
    <div className="text-5xl mb-4 text-red-500">{icon}</div>
    <h3 className="text-2xl font-bold text-[#1E3A2B] mb-2">{title}</h3>
    <p className="text-gray-700 flex-grow">{children}</p>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#FDFBF7]">
      {/* Section 1: Introduction */}
      <div className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#1E3A2B]">まるでステーキのような<br/>ハンバーガー</h2>
              <div className="mt-4 h-1.5 w-24 bg-red-500"></div>
              <p className="text-lg">
                しおやバーガーは、<strong>「肉を食べた満足感」</strong>をとことん追求した、肉肉しい本格ハンバーガー専門店です。
              </p>
              <p className="text-lg">
                ひと口噛めば、それはもうハンバーガーではなく、ステーキを食べているような体験。
              </p>
            </div>
            <div>
              <img
                src="https://res.cloudinary.com/dnmpt5bel/image/upload/v1767526247/S__412286984_endnka.jpg"
                alt="Juicy Shioya Burger"
                className="rounded-lg shadow-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Commitments */}
      <div className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#1E3A2B]">旨さの秘密</h2>
            <div className="mt-4 h-1.5 w-24 bg-red-500 mx-auto"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <CommitmentItem icon="🥩" title="牛肉100%パティ">
              つなぎは一切なし。肉本来の旨み・香り・食感を最大限に引き出しました。噛むほどにあふれ出すジューシーな肉汁をお楽しみください。
            </CommitmentItem>
            <CommitmentItem icon="🍞" title="新宿・峰屋の特製バンズ">
              “バンズの神様”と称される峰屋のバンズ。外は香ばしく、中はふんわり。肉の力強さを際立たせ、最後の一口まで美味しさが続きます。
            </CommitmentItem>
            <CommitmentItem icon="🥬" title="新鮮な地元野菜">
              使う野菜は、地元で採れた新鮮な食材。その土地だからこそ味わえる、ご当地バーガーとして仕上げています。「ここでしか食べられない味」をどうぞ。
            </CommitmentItem>
            <CommitmentItem icon="🍯" title="自家製ハニーマスタード">
              甘みと酸味のバランスを追求した自家製ソース。肉の旨みを引き立て、後味は驚くほどさっぱり。このソースが味を完成させます。
            </CommitmentItem>
          </div>
        </div>
      </div>

      {/* Section 3: TV Feature */}
      <div className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-[#1E3A2B] text-white p-8 md:p-12 rounded-lg shadow-2xl">
                 <div className="order-2 md:order-1">
                    <img 
                        src="https://picsum.photos/id/122/800/600"
                        alt="TV feature"
                        className="rounded-lg shadow-lg object-cover w-full h-full"
                    />
                </div>
                <div className="space-y-4 order-1 md:order-2">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-yellow-400">MEDIA</h3>
                    <h2 className="text-3xl sm:text-4xl font-bold">地上波テレビで紹介されました</h2>
                    <div className="mt-4 h-1 w-20 bg-yellow-400"></div>
                    <p className="text-lg mt-4">
                        しおやバーガーは、地上波テレビ番組にて<strong>「道の駅 最強バーガー」</strong>として紹介されました。
                    </p>
                    <p className="text-lg">
                        味・ボリューム・満足感。すべてが評価された、自信を持ってお届けする一杯です。
                    </p>
                </div>
            </div>
        </div>
      </div>
      
      {/* Section 4: Concept & CTA */}
      <div className="py-20 sm:py-28 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A2B]">地方では、なかなか出会えない<br/>本格ハンバーガー体験を。</h2>
            <p className="text-lg mt-6 max-w-3xl mx-auto">
                都会まで行かなくても、ここで食べられる。本気で作った、本格的なハンバーガー。それが、しおやバーガーです。
            </p>
            <div className="mt-12">
                <p className="text-2xl font-bold text-red-600">▶ 肉を味わう覚悟は、できていますか？</p>
                <a href="#menu" className="mt-6 inline-block bg-red-600 text-white font-bold py-4 px-10 rounded-full text-xl hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 shadow-lg">
                    今すぐメニューを体験する
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
