import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Globe, 
  DollarSign,
  Shield,
  Download,
  Trash2
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [notifications, setNotifications] = useState({
    goals: true,
    budget: true,
    expenses: false,
    community: true
  });

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('settingsTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('settingsMessage')} ⚙️</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-xl font-semibold text-gray-800">Profil Utilisateur</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
              <input
                type="text"
                defaultValue="Ahmed Benali"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                defaultValue="ahmed.benali@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                type="tel"
                defaultValue="+212 6 12 34 56 78"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Language & Currency */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-semibold text-gray-800">Langue et Devise</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('language')}</label>
              <select
                value={i18n.language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              >
                <option value="fr">Français 🇫🇷</option>
                <option value="en">English 🇺🇸</option>
                <option value="ar">العربية 🇲🇦</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('currency')}</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent">
                <option value="MAD">Dirham Marocain (MAD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="USD">Dollar US (USD)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fuseau Horaire</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent">
                <option value="Africa/Casablanca">Casablanca (GMT+1)</option>
                <option value="Europe/Paris">Paris (GMT+1)</option>
                <option value="America/New_York">New York (GMT-5)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-yellow-600" />
            <h3 className="text-xl font-semibold text-gray-800">{t('notifications')}</h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800 capitalize">{key}</p>
                  <p className="text-sm text-gray-500">
                    {key === 'goals' && 'Notifications pour vos objectifs'}
                    {key === 'budget' && 'Alertes de budget'}
                    {key === 'expenses' && 'Rappels de dépenses'}
                    {key === 'community' && 'Activité communautaire'}
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#fd6c9e]"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security & Privacy */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-red-600" />
            <h3 className="text-xl font-semibold text-gray-800">Sécurité et Confidentialité</h3>
          </div>
          
          <div className="space-y-4">
            <button className="w-full flex items-center gap-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Changer le mot de passe</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Exporter mes données</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
              <Trash2 className="w-5 h-5" />
              <span>Supprimer mon compte</span>
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-center">
        <button className="px-8 py-3 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl">
          {t('save')} les Modifications
        </button>
      </div>
    </div>
  );
};