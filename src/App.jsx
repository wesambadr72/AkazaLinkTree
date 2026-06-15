import React from 'react';
import { Dumbbell, Compass, Share2, Award, Globe, AtSign, Shield, ArrowRight, Heart } from 'lucide-react';
import { SiTiktok, SiTwitter, SiInstagram, SiTwitch } from "react-icons/si";
import LinkButton from './components/LinkButton';
import akazaHeader from '../asset/image/akazaHeader.jpg';
import akazaProfile from '../asset/image/akazaProfile.jpg';



function App() {
  const links = [
    {
      icon: SiTiktok,
      title: 'TikTok Account',
      subtitle: 'TikTok Account @akaza',
      href: 'https://www.tiktok.com/@akaza',
    },
    {
      icon: SiTwitter,
      title: 'Twitter Account',
      subtitle: 'Twitter Account @akaza',
      href: '#',
    },
    {
      icon: SiInstagram,
      title: 'Instagram Account',
      subtitle: 'Instagram Account @akaza',
      href: '#',
    },
    {
      icon: SiTwitch,
      title: 'Twitch Account',
      subtitle: 'Twitch Account @akaza',
      href: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-brand-cyan flex flex-col items-center justify-center p-4 font-changa relative overflow-hidden">
      {/* Large Japanese Characters in Background (Outside Card) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-between w-full max-w-5xl px-4 pointer-events-none select-none opacity-20 z-0">
        <span className="text-[12rem] md:text-[20rem] font-bold text-white">侍</span>
        <span className="text-[12rem] md:text-[20rem] font-bold text-white">父</span>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-card-cyan/10 backdrop-blur-xl rounded-tr-[5rem] rounded-bl-[5rem] rounded-tl-3xl rounded-br-3xl shadow-2xl overflow-hidden border-2 border-white/20 relative z-10">
        <div className="h-40 border-b-2 border-white/20 overflow-hidden bg-black/40">
          <img src={akazaHeader} alt="AKAZA Header" className="w-full h-full object-cover opacity-80" />
        </div>

        {/* Profile Section */}
        <div className="px-12 pb-8 pt-16 relative">
          {/* Profile Image - Centered and Overlapping Header */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 rounded-full border-4 border-black bg-black flex items-center justify-center overflow-hidden shadow-2xl">
              <img src={akazaProfile} alt="Akaza Profile" className="w-full h-full object-cover pb-1" />
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-black tracking-tighter font-audiowide text-black">AKAZA</h1>
              <p className="text-xl text-gray-900 font-changa">احب العب وبشارك لعبي الخايس للعالم</p>
            </div>

            {/* Support Button - Now centered below text */}
            <button className="flex items-center gap-2 bg-pink-600 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-pink-700 transition-all shadow-md active:scale-95">
              <span className="font-changa">ادعمني</span>
              <Heart size={18} fill="currentColor" />
            </button>
          </div>
        </div>

        {/* Links List - Inside Main Card with Padding */}
        <div className="px-8 pb-12 space-y-4">
          {links.map((link, index) => (
            <LinkButton key={index} {...link} />
          ))}
        </div>
      </div>
      

      {/* Footer */}
      <footer className="mt-12 w-full max-w-2xl text-center space-y-6">
        <div className="flex justify-center gap-6">
          <Globe size={20} className="cursor-pointer hover:scale-110 transition-transform" />
          <AtSign size={20} className="cursor-pointer hover:scale-110 transition-transform" />
          <Shield size={20} className="cursor-pointer hover:scale-110 transition-transform" />
        </div>
        
        <div className="h-px bg-black/20 w-full"></div>
        
        <div className="space-y-2">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase">
            © 2024 Ws7. ALL RIGHTS RESERVED.
          </p>
          <div className="flex justify-center gap-4 text-xs font-medium">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
