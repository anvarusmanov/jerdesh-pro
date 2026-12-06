"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, Clock, HelpCircle } from "lucide-react";
import { Ad } from "../model/types";
import { useFavorites } from '../model/useFavorites';

interface AdCardProps {
  ad: Ad;
}

export function AdCard({ ad }: AdCardProps) {
  const [imgError, setImgError] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(ad.id);

  if (ad.type === "test") {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between">
        <div>
          <div className="w-full h-36 rounded-xl bg-[#b9f66c] flex items-center justify-center mb-3 overflow-hidden">
            {!imgError && ad.image ? (
              <img
                src={ad.image}
                alt={ad.title}
                onError={() => setImgError(true)}
                className="w-20 h-20 object-cover rounded-full shadow"
              />
            ) : (
              <span className="text-2xl font-bold text-gray-800">JP</span>
            )}
          </div>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2">
            {ad.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
              {ad.questionsCount || 14} вопросов
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
              {ad.durationMinutes || 20} мин
            </span>
          </div>
        </div>

        <Link
          href={`/ads/${ad.id}`}
          className="w-full py-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white text-xs font-semibold text-center transition"
        >
          Пройти тест
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group">
      <Link
        href={`/ads/${ad.id}`}
        className="block relative h-44 w-full overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-600"
      >
        {!imgError && ad.image && (
          <img
            src={ad.image}
            alt={ad.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-medium text-gray-700 shadow-2xs">
          {ad.category}
        </span>
      </Link>

      <div className="p-3.5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-base font-bold text-gray-900">
              {ad.price.toLocaleString("ru-RU")} ₽
            </span>
            <button
              type="button"
              onClick={() => toggleFavorite(ad.id)}
              aria-label="В избранное"
              className={`transition cursor-pointer ${
                liked ? "text-rose-500" : "text-gray-400 hover:text-rose-500"
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? "fill-rose-500" : ""}`} />
            </button>
          </div>

          <Link
            href={`/ads/${ad.id}`}
            className="text-sm font-medium text-gray-800 hover:text-indigo-600 line-clamp-2 transition block mb-1.5"
          >
            {ad.title}
          </Link>

          <p className="text-xs text-gray-500">
            {ad.city}, м. {ad.metro}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 text-xs text-gray-500">
          <span className="truncate max-w-[130px]">{ad.authorName}</span>
          <span className="flex items-center gap-1 font-medium text-gray-700">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {ad.rating}
          </span>
        </div>
      </div>
    </div>
  );
}
