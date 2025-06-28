import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calculator, TrendingUp, DollarSign, Calendar } from 'lucide-react';

export const Simulator: React.FC = () => {
  const { t } = useTranslation();
  const [monthlyAmount, setMonthlyAmount] = useState(1000);
  const [duration, setDuration] = useState(12);
  const [interestRate, setInterestRate] = useState(3);

  const calculateResults = () => {
    const totalSaved = monthlyAmount * duration;
    const interest = (totalSaved * interestRate * duration) / (12 * 100);
    const totalWithInterest = totalSaved + interest;
    
    return {
      totalSaved,
      interest,
      totalWithInterest
    };
  };

  const results = calculateResults();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('simulatorTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('simulatorMessage')} 🔮</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Simulator Form */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-xl font-semibold text-gray-800">Paramètres de Simulation</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Montant mensuel (MAD)
              </label>
              <input
                type="number"
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                min="100"
                step="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Durée (mois)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                min="1"
                max="120"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Taux d'intérêt annuel (%)
              </label>
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                min="0"
                max="20"
                step="0.1"
              />
            </div>

            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors">
              <Calculator className="w-5 h-5" />
              {t('runSimulation')}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-gray-800">Résultats de la Simulation</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                <div className="flex items-center gap-3 mb-2">
                  <DollarSign className="w-5 h-5 text-[#fd6c9e]" />
                  <span className="font-medium text-pink-800">Total Épargné</span>
                </div>
                <p className="text-2xl font-bold text-[#fd6c9e]">{formatCurrency(results.totalSaved)}</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">Intérêts Gagnés</span>
                </div>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(results.interest)}</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-purple-800">Total Final</span>
                </div>
                <p className="text-3xl font-bold text-purple-600">{formatCurrency(results.totalWithInterest)}</p>
              </div>
            </div>
          </div>

          {/* Investment Tips */}
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border border-pink-200">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">💡 Conseils d'Investissement</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#fd6c9e]">•</span>
                Commencez tôt pour profiter des intérêts composés
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#fd6c9e]">•</span>
                Diversifiez vos investissements pour réduire les risques
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#fd6c9e]">•</span>
                Épargnez régulièrement, même de petits montants
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#fd6c9e]">•</span>
                Consultez un conseiller financier pour des montants importants
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};