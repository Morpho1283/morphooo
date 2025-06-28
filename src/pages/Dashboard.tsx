import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Target,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Calendar
} from 'lucide-react';
import { Transaction } from '../types';
import { Notification } from '../components/Notification';

interface DashboardProps {
  transactions: Transaction[];
  onAddTransaction: (type: 'income' | 'expense') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, onAddTransaction }) => {
  const { t } = useTranslation();

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const totalIncome = monthlyTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = monthlyTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const savingsGoal = 25000; // Mock savings goal
  const currentSavings = balance > 0 ? balance : 0;
  const savingsProgress = (currentSavings / savingsGoal) * 100;

  const recentTransactions = transactions.slice(0, 5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  const StatCard: React.FC<{
    title: string;
    amount: number;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
  }> = ({ title, amount, icon, color, bgColor }) => (
    <div className={`${bgColor} rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
          {icon}
        </div>
        <div className={`text-2xl font-bold ${color} group-hover:scale-110 transition-transform`}>
          {formatCurrency(Math.abs(amount))}
        </div>
      </div>
      <h3 className="text-gray-600 font-medium">{title}</h3>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#fd6c9e] to-purple-600 bg-clip-text text-transparent mb-2">
          {t('welcome')}
        </h1>
        <p className="text-gray-600 text-lg">{t('welcomeMessage')}</p>
      </div>

      {/* Motivational Notification */}
      {currentSavings > 0 && (
        <Notification 
          message={t('congratsGoal')}
          type="success"
        />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t('totalBalance')}
          amount={balance}
          icon={<Wallet className="w-6 h-6" />}
          color={balance >= 0 ? 'text-[#fd6c9e]' : 'text-red-600'}
          bgColor="bg-white"
        />
        <StatCard
          title={t('monthlyIncome')}
          amount={totalIncome}
          icon={<TrendingUp className="w-6 h-6" />}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        <StatCard
          title={t('monthlyExpenses')}
          amount={totalExpenses}
          icon={<TrendingDown className="w-6 h-6" />}
          color="text-red-600"
          bgColor="bg-red-50"
        />
        <StatCard
          title={t('savingsGoal')}
          amount={currentSavings}
          icon={<Target className="w-6 h-6" />}
          color="text-purple-600"
          bgColor="bg-purple-50"
        />
      </div>

      {/* Savings Progress */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">{t('savingsGoal')}</h3>
          <span className="text-sm text-gray-500">
            {formatCurrency(currentSavings)} / {formatCurrency(savingsGoal)}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#fd6c9e] to-purple-500 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${Math.min(savingsProgress, 100)}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {Math.round(savingsProgress)}% complete
        </p>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{t('quickActions')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => onAddTransaction('income')}
            className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors group"
          >
            <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium text-green-700">{t('addIncome')}</span>
          </button>
          <button
            onClick={() => onAddTransaction('expense')}
            className="flex items-center gap-3 p-4 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors group"
          >
            <div className="p-2 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
              <ArrowDownRight className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-medium text-red-700">{t('addExpense')}</span>
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">{t('recentTransactions')}</h3>
          <button className="text-[#fd6c9e] hover:text-pink-600 font-medium text-sm transition-colors">
            {t('viewAll')}
          </button>
        </div>
        
        {recentTransactions.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">{t('noTransactions')}</p>
            <p className="text-sm text-gray-400">{t('addFirstTransaction')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    transaction.type === 'income' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.type === 'income' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{t(transaction.category)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};