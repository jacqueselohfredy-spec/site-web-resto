
import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  return (
    <div className="relative flex-none w-64 h-80 group cursor-pointer overflow-hidden rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-violet-200/50 bg-white border border-violet-50">
      <img 
        src={item.imageUrl} 
        alt={item.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/90 via-violet-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
        <span className="text-[10px] font-black uppercase tracking-widest bg-violet-600 w-fit px-2 py-1 rounded mb-2">
          {item.category}
        </span>
        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
        <p className="text-xs text-violet-100 line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {item.description}
        </p>
        <div className="flex justify-between items-center border-t border-white/20 pt-3">
          <span className="text-lg font-black">{item.price}</span>
          <button className="bg-white text-violet-600 p-2 rounded-full hover:bg-violet-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
