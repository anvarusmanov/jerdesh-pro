"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Star,
  Eye,
  Share2,
  CheckCircle2,
} from "lucide-react";
import { Ad, adApi } from "@/entities/ad";

interface AdDetailViewProps {
  id: string;
}

export function AdDetailView({ id }: AdDetailViewProps) {
  const [ad, setAd] = useState<Ad | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPhone, setShowPhone] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    adApi
      .getById(id)
      .then((data) => {
        setAd(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка загрузки объявления:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="h-96 bg-white rounded-3xl animate-pulse border border-gray-100" />
      </div>
    );
  }

  if (!ad) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <p className="text-gray-500">Объявление не найдено</p>
        <Link
          href="/catalog"
          className="text-purple-600 font-medium hover:underline"
        >
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Назад в каталог</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Левая колонка: фото и описание (по структуре кадра Detail) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs">
            <div className="h-72 sm:h-96 bg-gradient-to-br from-blue-500 to-indigo-600 relative flex items-center justify-center">
              {ad.image ? (
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white/90 text-2xl font-bold tracking-wide">
                  Jerdesh Pro
                </span>
              )}
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-gray-800">
                {ad.category} • {ad.subCategory}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  {ad.city}, м. {ad.metro}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {ad.views} просмотров
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900">{ad.title}</h1>

              <div className="pt-4 border-t border-gray-100 space-y-2">
                <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Описание
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {ad.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Правая колонка: цена, автор и кнопки действия */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-5">
            <div>
              <p className="text-xs text-gray-400 mb-1">
                {ad.type === "test"
                  ? "Формат прохождения"
                  : "Стоимость / Зарплата"}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {ad.type === "test"
                  ? "Бесплатно (+50 баллов)"
                  : `${ad.price.toLocaleString("ru-RU")} ₽`}
              </p>
            </div>

            <div className="space-y-2.5">
              {ad.type === "test" ? (
                <button
                  type="button"
                  onClick={() => setApplied(true)}
                  className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
                >
                  {applied ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Тест начат!</span>
                    </>
                  ) : (
                    <span>
                      Начать тест ({ad.questionsCount || 14} вопросов)
                    </span>
                  )}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPhone(!showPhone)}
                    className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>
                      {showPhone ? ad.authorPhone : "Показать телефон"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplied(true)}
                    className="w-full py-3 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 text-sm font-semibold transition cursor-pointer"
                  >
                    {applied ? "Отклик отправлен ✓" : "Откликнуться"}
                  </button>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {ad.authorName}
                </p>
                <p className="text-xs text-gray-400">Проверенный автор</p>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{ad.rating}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
            className="w-full py-2.5 rounded-2xl bg-white border border-gray-100 text-xs font-medium text-gray-500 hover:text-purple-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Скопировать ссылку на объявление</span>
          </button>
        </div>
      </div>
    </div>
  );
}
