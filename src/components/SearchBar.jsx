import React, { useState } from 'react';
import { Search, Eye, Settings, Filter } from 'lucide-react';

const SearchBar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex-1 max-w-lg relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Найти пользователя"
            className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded">
          <Eye className="w-5 h-5" />
        </button>
        
        <button className="p-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded">
          <Settings className="w-5 h-5" />
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded"
          >
            <Filter className="w-5 h-5" />
          </button>
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded shadow-lg z-10">
              <div className="py-2">
                <a href="#" className="block px-4 py-3 text-sm text-white hover:bg-gray-700">
                  Все пользователи
                </a>
                <a href="#" className="block px-4 py-3 text-sm text-white hover:bg-gray-700">
                  Администраторы
                </a>
                <a href="#" className="block px-4 py-3 text-sm text-white hover:bg-gray-700">
                  Менеджеры
                </a>
                <a href="#" className="block px-4 py-3 text-sm text-white hover:bg-gray-700">
                  Пользователи
                </a>
              </div>
            </div>
          )}
        </div>
        
        <button className="px-6 py-3 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">
          + Добавить пользователя
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
