"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Globe, User, HelpCircle, LogOut } from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { useAuth, AuthModal } from "@/features/auth";
import { useFavorites } from "@/entities/ad";

const NAV_ITEMS = [
  { id: "catalog", label: "Каталог", href: "/catalog" },
  { id: "hr", label: "HR Кабинет", href: "/catalog?type=test" },
  {
    id: "learning",
    label: "Моё обучение",
    href: "/catalog?tab=learning",
    hasBadge: true,
  },
];

function NavPill() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { favoriteIds } = useFavorites();
  const typeParam = searchParams.get("type");
  const tabParam = searchParams.get("tab");

  const activeIndex =
    tabParam === "learning"
      ? 2
      : typeParam === "test"
        ? 1
        : pathname.startsWith("/catalog")
          ? 0
          : -1;

  return (
    <div className="hidden md:flex items-center bg-gray-100/90 p-1 rounded-full relative">
      {activeIndex !== -1 && (
        <div
          className="absolute top-1 bottom-1 w-[148px] bg-white rounded-full shadow-sm transition-transform duration-300 ease-out"
          style={{
            transform: `translateX(${activeIndex * 148}px)`,
          }}
        />
      )}

      {NAV_ITEMS.map((item, idx) => {
        const isActive = activeIndex === idx;
        return (
          <Link
            key={item.id}
            href={item.href}
            className={`relative z-10 w-[148px] py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-200 ${
              isActive
                ? "text-gray-900 font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <span>{item.label}</span>
            {item.hasBadge && (
              <span className="w-5 h-5 rounded-full bg-[#240046] text-white text-[11px] font-semibold flex items-center justify-center">
                {favoriteIds.length}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function Header() {
  const { user, isSkipped, isLoaded, loginOrRegister, skipAuth, logout } =
    useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    if (isLoaded && !user && !isSkipped) {
      setIsAuthOpen(true);
    }
  }, [isLoaded, user, isSkipped]);

  return (
    <>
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

          <Suspense fallback={null}>
            <NavPill />
          </Suspense>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Помощь"
              className="hidden sm:flex w-8 h-8 rounded-full border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-200 items-center justify-center transition cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  title="Открыть личный кабинет"
                  className="flex items-center gap-2.5 pl-3 pr-1.5 py-1 rounded-full border border-indigo-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 transition"
                >
                  <span className="text-xs font-semibold text-gray-800">
                    {user.name} • 250 баллов
                  </span>
                  <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  title="Выйти из аккаунта"
                  className="p-2 rounded-full text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthOpen(true)}
                className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer"
              >
                Войти / Регистрация
              </button>
            )}
          </div>
        </div>
        <div className="flex md:hidden items-center justify-around border-t border-gray-100 py-2 px-4 text-xs font-medium text-gray-600 bg-white">
          <Link href="/catalog" className="hover:text-indigo-600">
            Каталог
          </Link>
          <Link href="/catalog?type=test" className="hover:text-indigo-600">
            HR Кабинет
          </Link>
          <Link href="/catalog?tab=learning" className="hover:text-indigo-600">
            Избранное
          </Link>
        </div>
      </header>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={loginOrRegister}
        onSkip={skipAuth}
      />
    </>
  );
}
