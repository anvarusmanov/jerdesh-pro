'use client';

import { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';
import { Ad, adApi } from '@/entities/ad';

interface CreateAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (ad: Ad) => void;
}

export function CreateAdModal({ isOpen, onClose, onCreated }: CreateAdModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Работа');
  const [subCategory, setSubCategory] = useState('Программирование');
  const [city, setCity] = useState('Москва');
  const [metro, setMetro] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState<'ad' | 'test'>('ad');
  const [description, setDescription] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorPhone, setAuthorPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      const created = await adApi.create({
        title: title.trim(),
        category,
        subCategory: subCategory.trim() || category,
        city: city.trim() || 'Москва',
        metro: metro.trim() || 'Центр',
        price: type === 'test' ? 0 : Number(price) || 0,
        type,
        questionsCount: type === 'test' ? 15 : undefined,
        durationMinutes: type === 'test' ? 20 : undefined,
        rating: 5.0,
        views: 1,
        isPopular: true,
        image: '',
        description: description.trim() || 'Подробности уточняйте по телефону или в чате.',
        authorName: authorName.trim() || 'Анвар',
        authorPhone: authorPhone.trim() || '+7 (999) 000-00-00',
      });

      onCreated(created);
      setTitle('');
      setMetro('');
      setPrice('');
      setDescription('');
      onClose();
    } catch (err) {
      console.error('Ошибка при создании объявления:', err);
      alert('Не удалось сохранить объявление. Проверь соединение с MockAPI.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-gray-100 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-gray-900">Добавить публикацию</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setType('ad')}
              className={`py-2 rounded-lg transition cursor-pointer ${
                type === 'ad' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-gray-600'
              }`}
            >
              Объявление / Вакансия
            </button>
            <button
              type="button"
              onClick={() => setType('test')}
              className={`py-2 rounded-lg transition cursor-pointer ${
                type === 'test' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-gray-600'
              }`}
            >
              HR Тест / Курс
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Название *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Frontend-разработчик (стажёр)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Категория</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Работа">Работа</option>
                <option value="Недвижимость">Недвижимость</option>
                <option value="Транспорт">Транспорт</option>
                <option value="Такси/Грузоперевозки">Такси/Грузоперевозки</option>
                <option value="Вакансии">Вакансии</option>
              </select>
            </div>

            {type === 'ad' && (
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Цена / Зарплата (₽)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="80000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Город</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Метро / Район</label>
              <input
                type="text"
                value={metro}
                onChange={(e) => setMetro(e.target.value)}
                placeholder="Текстильщики"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Имя контакта</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Телефон</label>
              <input
                type="text"
                value={authorPhone}
                onChange={(e) => setAuthorPhone(e.target.value)}
                placeholder="+7 (999) 123-45-67"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Описание</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Опишите условия работы, требования или детали объявления..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold transition cursor-pointer"
            >
              {submitting ? 'Публикуем...' : 'Опубликовать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
