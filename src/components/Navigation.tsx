import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Home, 
  DollarSign, 
  Receipt, 
  Target,
  BookOpen,
  Calculator,
  Users,
  Settings,
  Wallet
} from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

export const Navigation: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: Home, label: t('dashboard') },
    { path: '/budget', icon: DollarSign, label: t('budget') },
    { path: '/expenses', icon: Receipt, label: t('expenses') },
    { path: '/goals', icon: Target, label: t('goals') },
    { path: '/courses', icon: BookOpen, label: t('courses') },
    { path: '/simulator', icon: Calculator, label: t('simulator') },
    { path: '/community', icon: Users, label: t('community') },
    { path: '/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <>
      {/* Header */}
      <header className="bg-gradient-to-r from-[#fd6c9e] to-pink-500 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="p-2 bg-white/20 rounded-lg">
                <Wallet className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold">Flouss</h1>
            </Link>
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-1 py-2 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-pink-100 text-[#fd6c9e] shadow-sm'
                      : 'text-gray-600 hover:text-[#fd6c9e] hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};