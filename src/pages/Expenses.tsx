import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Receipt, Calendar, Filter, Trash2, Edit } from 'lucide-react';

export const Expenses: React.FC = () => {
  const { t } = useTranslation();
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Restaurant Café de Paris', amount: 180, category: 'food', date: '2024-01-15' },
    { id: 2, description: 'Carburant Shell', amount: 320, category: 'transport', date: '2024-01-14' },
    { id: 3, description: 'Courses Marjane', amount: 450, category: 'food', date: '2024-01-13' },
    { id: 4, description: 'Cinéma Megarama', amount: 120, category: 'entertainment', date: '2024-01-12' },
    { id: 5, description: 'Facture LYDEC', amount: 280, category: 'bills', date: '2024-01-10' },
  ]);

  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [showForm, setShowForm] = useState(false);

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount || !newExpense.category) return;

    const expense = {
      id: Date.now(),
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      category: newExpense.category,
      date: newExpense.date
    };

    setExpenses([expense, ...expenses]);
    setNewExpense({
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowForm(false);
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      food: 'bg-red-100 text-red-700',
      transport: 'bg-blue-100 text-blue-700',
      entertainment: 'bg-green-100 text-green-700',
      bills: 'bg-yellow-100 text-yellow-700',
      shopping: 'bg-purple-100 text-purple-700',
      healthcare: 'bg-pink-100 text-pink-700',
      education: 'bg-indigo-100 text-indigo-700',
      other: 'bg-gray-100 text-gray-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const todayExpenses = expenses.filter(expense => 
    expense.date === new Date().toISOString().split('T')[0]
  ).reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('expensesTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('expensesMessage')} 💸</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Receipt className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-semibold text-gray-800">Ce Mois</h3>
          </div>
          <p className="text-3xl font-bold text-red-600">{formatCurrency(totalExpenses)}</p>
          <p className="text-sm text-gray-500 mt-1">Total dépensé</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-lg font-semibold text-gray-800">Aujourd'hui</h3>
          </div>
          <p className="text-3xl font-bold text-[#fd6c9e]">{formatCurrency(todayExpenses)}</p>
          <p className="text-sm text-gray-500 mt-1">{expenses.filter(e => e.date === new Date().toISOString().split('T')[0]).length} transaction(s)</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Moyenne</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">
            {formatCurrency(expenses.length > 0 ? totalExpenses / expenses.length : 0)}
          </p>
          <p className="text-sm text-gray-500 mt-1">Par transaction</p>
        </div>
      </div>

      {/* Add Expense Button */}
      <div className="flex justify-center">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-3 px-6 py-3 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          {t('addExpense')}
        </button>
      </div>

      {/* Add Expense Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Ajouter une Dépense</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Description (ex: Restaurant)"
              value={newExpense.description}
              onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Montant (MAD)"
              value={newExpense.amount}
              onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
            <select
              value={newExpense.category}
              onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            >
              <option value="">Sélectionner une catégorie</option>
              <option value="food">Alimentation</option>
              <option value="transport">Transport</option>
              <option value="entertainment">Divertissement</option>
              <option value="bills">Factures</option>
              <option value="shopping">Shopping</option>
              <option value="healthcare">Santé</option>
              <option value="education">Éducation</option>
              <option value="other">Autre</option>
            </select>
            <input
              type="date"
              value={newExpense.date}
              onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAddExpense}
              className="px-6 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
            >
              Ajouter
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Recent Expenses */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">{t('recentExpenses')}</h3>
        
        <div className="space-y-3">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Receipt className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{expense.description}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense.category)}`}>
                    {t(expense.category)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-red-600">-{formatCurrency(expense.amount)}</p>
                  <p className="text-sm text-gray-500">{new Date(expense.date).toLocaleDateString('fr-FR')}</p>
                </div>
                <button
                  onClick={() => handleDeleteExpense(expense.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};