'use client';

import Link from 'next/link';
import { Globe, User } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-full bg-indigo-600/10 text-indigo-600 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            Jerdesh Pro
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-gray-700">
          <Link href="/catalog" className="hover:text-indigo-600 transition">
            Каталог
          </Link>
          <Link href="/catalog?type=test" className="hidden sm:inline hover:text-indigo-600 transition">
            HR Кабинет
          </Link>
          <Link
            href="/catalog"
            className="hidden md:flex items-center gap-2 text-gray-800 hover:text-indigo-600 transition"
          >
            <span>Мое обучение</span>
            <span className="w-5 h-5 rounded-full bg-gray-900 text-white text-[11px] font-semibold flex items-center justify-center">
              4
            </span>
          </Link>

          <div className="flex items-center gap-2.5 pl-3 pr-1.5 py-1 rounded-full border border-indigo-200 bg-white">
            <span className="text-xs font-semibold text-gray-800">
              250 баллов
            </span>
            <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
