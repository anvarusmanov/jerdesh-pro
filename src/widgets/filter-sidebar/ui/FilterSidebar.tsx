'use client';

import { RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  selectedType: 'all' | 'ad' | 'test';
  setSelectedType: (val: 'all' | 'ad' | 'test') => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  onReset: () => void;
}

const CATEGORIES = ['Все', 'Работа', 'Недвижимость', 'Транспорт', 'Такси/Грузоперевозки', 'Вакансии'];

export function FilterSidebar({
  selectedType,
  setSelectedType,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs space-y-6 h-fit">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-900">Фильтры</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-gray-400 hover:text-purple-600 flex items-center gap-1 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Сбросить
        </button>
      </div>

      {/* Переключатель: Объявления / Тесты и вакансии (Desktop 7 vs Desktop 8/9) */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Формат</p>
        <div className="grid grid-cols-3 gap-1.5 bg-gray-100 p-1 rounded-xl text-xs font-medium">
          {[
            { id: 'all', label: 'Все' },
            { id: 'ad', label: 'Объявления' },
            { id: 'test', label: 'Тесты' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedType(tab.id as 'all' | 'ad' | 'test')}
              className={`py-1.5 rounded-lg transition cursor-pointer ${
                selectedType === tab.id
                  ? 'bg-white text-purple-700 shadow-xs font-semibold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Направление / Категория */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Направление</p>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
                className="accent-purple-600 w-4 h-4 cursor-pointer"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Цена до */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Цена до (₽)</p>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Например, 150000"
          className="w-full px-3.5 py-2 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
        />
      </div>
    </aside>
  );
}
