import React from 'react';
import { ArrowRight } from 'lucide-react';

function LinkButton({ icon: Icon, title, subtitle, href }){
    
  return (
    <a
    href={href}
    className="flex items-center justify-between w-full p-4 mb-4 border-2 border-white/20 rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 shadow-lg group"
  >
    <div className="flex items-center gap-4">
      <div className="text-pink-800">
        <Icon size={24} />
      </div>
      <div className="text-left rtl:text-right">
        <h3 className="font-audiowide font-bold text-lg leading-tight">{title}</h3>
        <p className="text-xs text-gray-700 font-changa">{subtitle}</p>
      </div>
    </div>
    <ArrowRight size={20} className="text-white group-hover:translate-x-1 transition-transform" />
  </a>
);
}

export default LinkButton;