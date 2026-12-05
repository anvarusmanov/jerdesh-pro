'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Briefcase, Home, Car, Truck, Sparkles, ArrowRight } from 'lucide-react';
import { Ad, adApi, AdCard } from '@/entities/ad';

const CATEGORIES = [
  { name: 'Популярные', count: '6530 об.', icon: Sparkles, bg: 'bg-purple-50 text-purple-600' },
  { name: 'Вакансии', count: '65 об.', icon: Briefcase, bg: 'bg-pink-50 text-pink-600' },
  { name: 'Недвижимость', count: '120 об.', icon: Home, bg: 'bg-blue-50 text-blue-600' },
  { name: 'Такси/Грузоперевозки', count: '34 об.', icon: Truck, bg: 'bg-indigo-50 text-indigo-600' },
  { name: 'Транспорт', count: '48 об.', icon: Car, bg: 'bg-emerald-50 text-emerald-600' },
];

export function HomeView() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  useEffect(() => {
    adApi
      .getAll()
      .then((data) => {
        setAds(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Ошибка загрузки объявлений:', err);
        setLoading(false);
      });
  }, []);

  const filteredAds = ads.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === 'Все' ||
      selectedCategory === 'Популярные' ||
      item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Главный баннер и строка поиска по макету Desktop - 6 */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Онлайн-платформа по поиску работы в Москве!
          </h1>
          <span className="text-xs text-gray-400">Jerdesh Pro • Актуальные объявления</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Найти работу, жильё или услугу..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="md:col-span-3 px-3.5 py-2.5 rounded-xl bg-gray-100 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="Все">Все категории</option>
            <option value="Работа">Работа</option>
            <option value="Недвижимость">Недвижимость</option>
            <option value="Транспорт">Транспорт</option>
            <option value="Такси/Грузоперевозки">Такси/Грузоперевозки</option>
            <option value="Вакансии">Вакансии и тесты</option>
          </select>

          <Link
            href="/catalog"
            className="md:col-span-3 py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <span>Перейти в каталог</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Горизонтальные карточки категорий */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(active ? 'Все' : cat.name)}
              className={`bg-white p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                active ? 'border-purple-600 ring-2 ring-purple-100' : 'border-gray-100 hover:border-purple-200'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{cat.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{cat.count}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.bg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </section>

      {/* Сетка объявлений из MockAPI */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            Свежие объявления ({filteredAds.length})
          </h2>
          <Link href="/catalog" className="text-sm font-medium text-purple-600 hover:underline">
            Смотреть все →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-72 bg-white rounded-2xl animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredAds.map((ad) => (
              <AdCard key={ad.id} ad={ad} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
