'use client';

import React, { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { IoMdSearch } from 'react-icons/io';

interface BoardSearchProps {
  query: string;
  setQuery: (query: string) => void;
  placeholder?: string;
}

export default function BoardSearch({ query, setQuery, placeholder = 'Search...' }: BoardSearchProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const clearInput = () => {
    setQuery('');
  };

  return (
    <div className={`flex items-center bg-[#e1e6e6] rounded-full px-4 py-2 border ${isFocused ? 'border-[#3874ff] ring-1 ring-[#3874ff]' : 'border-transparent'} transition-all duration-200 flex-1 ml-2 md:ml-0`}>
      <input
        type="text"
        value={query}
        onChange={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="bg-transparent border-none outline-none w-full text-gray-700 placeholder-gray-500"
      />
      <button
        onClick={query ? clearInput : undefined}
        className={`ml-2 p-1 rounded-full text-white transition-colors duration-200 ${query ? 'bg-[#3874ff] hover:bg-blue-600 cursor-pointer' : 'bg-gray-400 cursor-default'}`}
      >
        {query ? <IoClose className="w-4 h-4" /> : <IoMdSearch className="w-4 h-4" />}
      </button>
    </div>
  );
}
