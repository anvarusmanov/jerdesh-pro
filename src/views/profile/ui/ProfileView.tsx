"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  User,
  Phone,
  Mail,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { Ad, adApi } from "@/entities/ad";
import { useAuth, AuthModal } from "@/features/auth";
import { CreateAdModal } from "@/features/create-ad";
export function ProfileView() {
  const { user, isLoaded, loginOrRegister, logout } = useAuth();
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  useEffect(() => {
    if (!isLoaded || !user) return;
    let isMounted = true;
    adApi
      .getAll()
      .then((data) => {
        if (!isMounted) return;
        const myIds: string[] = JSON.parse(
          localStorage.getItem("jerdesh_my_ads") || "[]",
        );
        const onlyMine = data.filter(
          (item) =>
            myIds.includes(item.id) ||
            item.authorName.trim().toLowerCase() ===
              user.name.trim().toLowerCase(),
        );
        setAds(onlyMine);
        setLoading(false);
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [isLoaded, user?.name]);
  const handleDelete = async (id: string) => {
    if (!confirm("Удалить это объявление из базы?")) return;
    try {
      await adApi.delete(id);
      const myIds: string[] = JSON.parse(
        localStorage.getItem("jerdesh_my_ads") || "[]",
      );
      localStorage.setItem(
        "jerdesh_my_ads",
        JSON.stringify(myIds.filter((item) => item !== id)),
      );
      setAds((prev) => prev.filter((item) => item.id !== id));
    } catch {
      alert("Не удалось удалить объявление.");
    }
  };
  const handleSaved = (savedAd: Ad, isEdit: boolean) => {
    if (isEdit) {
      setAds((prev) =>
        prev.map((item) => (item.id === savedAd.id ? savedAd : item)),
      );
    } else {
      setAds((prev) => [savedAd, ...prev]);
    }
  };
  if (isLoaded && !user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        {" "}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xs space-y-4">
          {" "}
          <h1 className="text-xl font-bold text-gray-900">
            Личный кабинет
          </h1>{" "}
          <p className="text-sm text-gray-500">
            {" "}
            Войдите в аккаунт или зарегистрируйтесь, чтобы управлять своими
            объявлениями.{" "}
          </p>{" "}
          <button
            type="button"
            onClick={() => setIsAuthOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition cursor-pointer"
          >
            {" "}
            Войти / Регистрация{" "}
          </button>{" "}
        </div>{" "}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onSuccess={loginOrRegister}
        />{" "}
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {" "}
      {/* Карточка профиля */}{" "}
      <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {" "}
        <div className="flex items-center gap-4">
          {" "}
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            {" "}
            <User className="w-7 h-7" />{" "}
          </div>{" "}
          <div>
            {" "}
            <div className="flex items-center gap-2.5">
              {" "}
              <h1 className="text-xl font-bold text-gray-900">
                {user?.name}
              </h1>{" "}
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {" "}
                250 баллов{" "}
              </span>{" "}
            </div>{" "}
            <div className="flex flex-wrap items-center gap-4 mt-1 text-xs text-gray-500">
              {" "}
              <span className="flex items-center gap-1">
                {" "}
                <Mail className="w-3.5 h-3.5" /> {user?.email}{" "}
              </span>{" "}
              <span className="flex items-center gap-1">
                {" "}
                <Phone className="w-3.5 h-3.5" /> {user?.phone}{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="flex items-center gap-2.5">
          {" "}
          <button
            type="button"
            onClick={() => {
              setEditingAd(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            {" "}
            <Plus className="w-4 h-4" /> <span>Добавить объявление</span>{" "}
          </button>{" "}
          <button
            type="button"
            onClick={logout}
            className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            {" "}
            <LogOut className="w-4 h-4" /> <span>Выйти</span>{" "}
          </button>{" "}
        </div>{" "}
      </section>{" "}
      <section className="space-y-3">
        {" "}
        <h2 className="text-base font-bold text-gray-900">
          {" "}
          Мои публикации ({ads.length}){" "}
        </h2>{" "}
        {loading ? (
          <div className="space-y-3">
            {" "}
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-20 bg-white rounded-2xl animate-pulse border border-gray-100"
              />
            ))}{" "}
          </div>
        ) : ads.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-gray-100 text-center space-y-3">
            {" "}
            <p className="text-sm font-medium text-gray-700">
              {" "}
              У вас пока нет опубликованных объявлений{" "}
            </p>{" "}
            <p className="text-xs text-gray-400">
              {" "}
              Создайте свою первую публикацию — она появится здесь, и вы сможете
              её редактировать или удалить.{" "}
            </p>{" "}
            <button
              type="button"
              onClick={() => {
                setEditingAd(null);
                setIsModalOpen(true);
              }}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer"
            >
              {" "}
              <Plus className="w-4 h-4" />{" "}
              <span>Создать первое объявление</span>{" "}
            </button>{" "}
          </div>
        ) : (
          <div className="space-y-2.5">
            {" "}
            {ads.map((ad) => (
              <div
                key={ad.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-2xs transition"
              >
                {" "}
                <div className="space-y-1">
                  {" "}
                  <div className="flex items-center gap-2">
                    {" "}
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[11px] font-medium">
                      {" "}
                      {ad.category}{" "}
                    </span>{" "}
                    <span className="text-xs font-bold text-indigo-600">
                      {" "}
                      {ad.type === "test"
                        ? "HR Тест"
                        : `${ad.price.toLocaleString("ru-RU")} ₽`}{" "}
                    </span>{" "}
                  </div>{" "}
                  <h3 className="text-sm font-semibold text-gray-900">
                    {" "}
                    {ad.title}{" "}
                  </h3>{" "}
                  <p className="text-xs text-gray-400">
                    {" "}
                    {ad.city}, м. {ad.metro} • Автор: {ad.authorName}{" "}
                  </p>{" "}
                </div>{" "}
                <div className="flex items-center gap-2 shrink-0">
                  {" "}
                  <Link
                    href={`/ads/${ad.id}`}
                    title="Открыть страницу"
                    className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 transition"
                  >
                    {" "}
                    <ExternalLink className="w-4 h-4" />{" "}
                  </Link>{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAd(ad);
                      setIsModalOpen(true);
                    }}
                    className="px-3 py-2 rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {" "}
                    <Pencil className="w-3.5 h-3.5" />{" "}
                    <span>Изменить</span>{" "}
                  </button>{" "}
                  <button
                    type="button"
                    onClick={() => handleDelete(ad.id)}
                    className="px-3 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {" "}
                    <Trash2 className="w-3.5 h-3.5" /> <span>Удалить</span>{" "}
                  </button>{" "}
                </div>{" "}
              </div>
            ))}{" "}
          </div>
        )}{" "}
      </section>{" "}
      <CreateAdModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaved={handleSaved}
        initialAd={editingAd}
        defaultAuthorName={user?.name}
        defaultAuthorPhone={user?.phone}
      />{" "}
    </div>
  );
}
