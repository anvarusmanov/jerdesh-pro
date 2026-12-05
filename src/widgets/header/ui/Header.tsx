'use client';

import Link from 'next/link';
import { Search, PlusCircle, User } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Header() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/catalog?search=${encodeURIComponent(trimmed)}` : '/catalog');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
            JP
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            Jerdesh <span className="text-purple-600">Pro</span>
          </span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по курсам, вакансиям и объявлениям..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
          />
        </form>

        <nav className="flex items-center gap-4 lg:gap-6 text-sm font-medium text-gray-700">
          <Link href="/catalog" className="hover:text-purple-600 transition">
            Каталог
          </Link>
          <Link href="/catalog?type=test" className="hidden sm:inline hover:text-purple-600 transition">
            HR Кабинет
          </Link>
          <Link
            href="/catalog"
            className="hidden lg:flex items-center gap-1.5 text-gray-800 hover:text-purple-600 transition"
          >
            <span>Мои объявления</span>
            <PlusCircle className="w-4 h-4 text-purple-600" />
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
            <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold">
              242 балла
            </span>
            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
