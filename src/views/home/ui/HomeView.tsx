"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  LayoutGrid,
  Code2,
  Presentation,
  BriefcaseBusiness,
  PenTool,
  Wallet,
  ChevronRight,
} from "lucide-react";
import { Ad, adApi, AdCard } from "@/entities/ad";
import { Plus } from "lucide-react";
import { CreateAdModal } from "@/features/create-ad";
import { useAuth, AuthModal } from "@/features/auth";

const DIRECTIONS = [
  { name: "Все курсы", icon: LayoutGrid },
  { name: "Программирование", icon: Code2 },
  { name: "Маркетинг", icon: Presentation },
  { name: "Управление бизнесом", icon: BriefcaseBusiness },
  { name: "Цифровой дизайн", icon: PenTool },
  { name: "Финансы и бухгалтерия", icon: Wallet },
];

const PROMO_CARDS = [
  {
    title: "Учиться по подписке Skillbox",
    count: "50 курсов",
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Мини-курсы",
    count: "50 курсов",
    accent: "from-pink-400 to-violet-500",
  },
  {
    title: "Начать бесплатно",
    count: "50 курсов",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    title: "Хиты продаж",
    count: "50 курсов",
    accent: "from-amber-400 to-orange-500",
  },
];

export function HomeView() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"all" | "connected">("all");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [selectedFormat, setSelectedFormat] = useState<"all" | "ad" | "test">(
    "all",
  );
  const [activeDirection, setActiveDirection] = useState("Все курсы");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { user, loginOrRegister } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handlePostClick = () => {
    if (!user) {
      setIsAuthModalOpen(true);
    } else {
      setIsModalOpen(true);
    }
  };

  useEffect(() => {
    adApi
      .getAll()
      .then((data) => {
        setAds(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка загрузки:", err);
        setLoading(false);
      });
  }, []);

  const filteredAds = ads.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesTab = tab === "all" || item.type === "test";
    const matchesCategory =
      selectedCategory === "Все" || item.category === selectedCategory;
    const matchesFormat =
      selectedFormat === "all" || item.type === selectedFormat;
    const matchesDirection =
      activeDirection === "Все курсы" ||
      item.subCategory.toLowerCase().includes(activeDirection.toLowerCase()) ||
      item.category.toLowerCase().includes(activeDirection.toLowerCase());

    return (
      matchesSearch &&
      matchesTab &&
      matchesCategory &&
      matchesFormat &&
      matchesDirection
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* 1. Белый блок поиска с рабочими фильтрами */}
      <section className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-xs space-y-5">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          Онлайн-платформа по поиску работы в Москве!
        </h1>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Найти сервис по названию"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center bg-gray-100 p-1 rounded-xl text-xs font-medium">
              <button
                type="button"
                onClick={() => setTab("all")}
                className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                  tab === "all"
                    ? "bg-white text-gray-900 shadow-xs"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Все
              </button>
              <button
                type="button"
                onClick={() => setTab("connected")}
                className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                  tab === "connected"
                    ? "bg-white text-gray-900 shadow-xs"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Подключенные
              </button>
            </div>

            {/* Селект 1: Фильтрация по категории */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="Все">Все категории</option>
              <option value="Работа">Работа</option>
              <option value="Недвижимость">Недвижимость</option>
              <option value="Транспорт">Транспорт</option>
              <option value="Такси/Грузоперевозки">Такси/Грузоперевозки</option>
              <option value="Вакансии">Вакансии</option>
            </select>

            {/* Селект 2: Фильтрация по формату */}
            <select
              value={selectedFormat}
              onChange={(e) =>
                setSelectedFormat(e.target.value as "all" | "ad" | "test")
              }
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="all">Все форматы</option>
              <option value="ad">Объявления</option>
              <option value="test">Вакансии и тесты</option>
            </select>
          </div>
        </div>
      </section>

      {/* 2. Квадратные карточки направлений */}
      <section className="relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DIRECTIONS.map((dir) => {
            const Icon = dir.icon;
            const isActive = activeDirection === dir.name;
            return (
              <button
                key={dir.name}
                type="button"
                onClick={() =>
                  setActiveDirection(isActive ? "Все курсы" : dir.name)
                }
                className={`bg-white p-4 h-32 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer ${
                  isActive
                    ? "border-indigo-600 ring-1 ring-indigo-600"
                    : "border-gray-100 hover:border-indigo-200"
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">
                  {dir.name}
                </span>
                <Icon className="w-6 h-6 text-indigo-600 stroke-[1.75]" />
              </button>
            );
          })}
        </div>

        <Link
          href="/catalog"
          aria-label="В каталог"
          className="hidden lg:flex w-9 h-9 rounded-full bg-gray-900 text-white items-center justify-center shadow-md absolute -right-4 top-1/2 -translate-y-1/2 hover:bg-indigo-600 transition"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      </section>

      {/* 3. Промо-карточки */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PROMO_CARDS.map((card) => (
          <Link
            key={card.title}
            href="/catalog"
            className="bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-sm transition flex items-center justify-between gap-3 overflow-hidden group"
          >
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-indigo-600 transition">
                {card.title}
              </h3>
              <p className="text-xs text-gray-400">{card.count}</p>
            </div>
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.accent} shrink-0 opacity-90 group-hover:scale-105 transition-transform`}
            />
          </Link>
        ))}
      </section>

      {/* 4. Нижняя сетка карточек */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">
            Рекомендуемые программы и объявления ({filteredAds.length})
          </h2>
          <button
            type="button"
            onClick={handlePostClick}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Подать объявление</span>
          </button>

          {(selectedCategory !== "Все" ||
            selectedFormat !== "all" ||
            activeDirection !== "Все курсы" ||
            search) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Все");
                setSelectedFormat("all");
                setActiveDirection("Все курсы");
                setSearch("");
                setTab("all");
              }}
              className="text-xs font-semibold text-rose-500 hover:underline cursor-pointer"
            >
              Сбросить фильтры ×
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-64 bg-white rounded-2xl animate-pulse border border-gray-100"
              />
            ))}
          </div>
        ) : filteredAds.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredAds.map((ad) => (
              <AdCard key={ad.id} ad={ad} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-gray-100 text-sm text-gray-500">
            По выбранным фильтрам объявлений пока нет.
          </div>
        )}
      </section>
      <CreateAdModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={(createdAd) => setAds((prev) => [createdAd, ...prev])}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(profile) => {
          loginOrRegister(profile);
          setIsModalOpen(true); // Сразу открываем создание объявления после входа!
        }}
        requireForPost={true}
      />
    </div>
  );
}
