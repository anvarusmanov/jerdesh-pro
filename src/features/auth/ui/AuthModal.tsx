'use client';

import { useState } from 'react';
import { X, UserCheck } from 'lucide-react';
import { UserProfile } from '../model/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: UserProfile) => void;
  onSkip?: () => void;
  requireForPost?: boolean;
}

export function AuthModal({
  isOpen,
  onClose,
  onSuccess,
  onSkip,
  requireForPost = false,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    onSuccess({
      name: mode === 'register' && name.trim() ? name.trim() : email.split('@')[0],
      phone: phone.trim() || '+7 (999) 000-00-00',
      email: email.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-gray-100 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-gray-900">
              {mode === 'register' ? 'Регистрация аккаунта' : 'Вход в аккаунт'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {requireForPost && (
          <div className="p-3 rounded-xl bg-amber-50 text-amber-800 text-xs font-medium">
            Чтобы опубликовать объявление, войдите в аккаунт или зарегистрируйтесь.
          </div>
        )}

        <div className="grid grid-cols-2 gap-1.5 bg-gray-100 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 rounded-lg transition cursor-pointer ${
              mode === 'register' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-gray-600'
            }`}
          >
            Регистрация
          </button>
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 rounded-lg transition cursor-pointer ${
              mode === 'login' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-gray-600'
            }`}
          >
            Войти
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Ваше имя *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Анвар"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Телефон</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@jerdesh.pro"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Пароль *</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition cursor-pointer"
          >
            {mode === 'register' ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </form>

        {onSkip && !requireForPost && (
          <button
            type="button"
            onClick={() => {
              onSkip();
              onClose();
            }}
            className="w-full py-2 text-xs font-medium text-gray-400 hover:text-gray-700 transition cursor-pointer"
          >
            Пропустить пока (продолжить как гость)
          </button>
        )}
      </div>
    </div>
  );
}
