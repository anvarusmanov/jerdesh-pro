"use client";

import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Ad, adApi, AdCard } from "@/entities/ad";
import { FilterSidebar } from "@/widgets/filter-sidebar";
import { useFavorites } from '../../../entities/ad/';


export function CatalogView() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialType =
    (searchParams.get("type") as "all" | "ad" | "test") || "all";

  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState<"all" | "ad" | "test">(
    initialType,
  );
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [maxPrice, setMaxPrice] = useState("");
  const tabParam = searchParams.get("tab");
  const { favoriteIds } = useFavorites();

  useEffect(() => {
    adApi
      .getAll()
      .then((data) => {
        setAds(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка загрузки каталога:", err);
        setLoading(false);
      });
  }, []);

  const filteredAds = useMemo(() => {
    return ads.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesCategory = selectedCategory === 'Все' || item.category === selectedCategory;
      const matchesPrice = !maxPrice || item.price <= Number(maxPrice);
      const matchesFavorites = tabParam !== 'learning' || favoriteIds.includes(item.id);
      return matchesSearch && matchesType && matchesCategory && matchesPrice && matchesFavorites;
    });
  }, [ads, search, selectedType, selectedCategory, maxPrice, tabParam, favoriteIds]);


  const handleReset = () => {
    setSearch("");
    setSelectedType("all");
    setSelectedCategory("Все");
    setMaxPrice("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <FilterSidebar
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            onReset={handleReset}
          />
        </div>

        <div className="lg:col-span-9 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="text-lg font-bold text-gray-900">
              {tabParam === 'learning' ? `Избранное и обучение (${filteredAds.length})` : `Каталог (${filteredAds.length})`}
            </h1>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск в каталоге..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 bg-white rounded-2xl animate-pulse border border-gray-100"
                />
              ))}
            </div>
          ) : filteredAds.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 text-gray-500 text-sm">
              По выбранным фильтрам ничего не найдено.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
