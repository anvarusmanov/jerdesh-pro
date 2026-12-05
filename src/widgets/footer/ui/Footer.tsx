import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
            JP
          </div>
          <span className="font-bold text-gray-900">
            Jerdesh <span className="text-purple-600">Pro</span>
          </span>
          <span className="text-xs text-gray-400 ml-2">© 2026 Все права защищены</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-gray-600">
          <Link href="/" className="hover:text-purple-600 transition">
            Главная
          </Link>
          <Link href="/catalog" className="hover:text-purple-600 transition">
            Каталог объявлений
          </Link>
          <Link href="/catalog?type=test" className="hover:text-purple-600 transition">
            HR Тесты
          </Link>
        </nav>
      </div>
    </footer>
  );
}
