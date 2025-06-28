import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PieChart, Plus, TrendingUp, AlertCircle, Edit, Save } from 'lucide-react';

export const Budget: React.FC = () => {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [budgetCategories, setBudgetCategories] = useState([
    { name: 'food', allocated: 2000, spent: 1650, color: 'bg-red-500' },
    { name: 'transport', allocated: 800, spent: 720, color: 'bg-blue-500' },
    { name: 'entertainment', allocated: 500, spent: 380, color: 'bg-green-500' },
    { name: 'bills', allocated: 1200, spent: 1200, color: 'bg-yellow-500' },
    { name: 'shopping', allocated: 600, spent: 450, color: 'bg-purple-500' },
  ]);

  const [newCategory, setNewCategory] = useState({
    name: '',
    allocated: '',
    color: 'bg-gray-500'
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  const getProgressColor = (spent: number, allocated: number) => {
    const percentage = (spent / allocated) * 100;
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const totalAllocated = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const remaining = totalAllocated - totalSpent;

  const handleUpdateBudget = (index: number, field: 'allocated', value: number) => {
    const updated = [...budgetCategories];
    updated[index][field] = value;
    setBudgetCategories(updated);
  };

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.allocated) return;

    const category = {
      name: newCategory.name,
      allocated: parseFloat(newCategory.allocated),
      spent: 0,
      color: newCategory.color
    };

    setBudgetCategories([...budgetCategories, category]);
    setNewCategory({ name: '', allocated: '', color: 'bg-gray-500' });
    setShowAddForm(false);
  };

  const handleDeleteCategory = (index: number) => {
    setBudgetCategories(budgetCategories.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('budgetTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('budgetMessage')} 🧠</p>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <PieChart className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-lg font-semibold text-gray-800">Budget Total</h3>
          </div>
          <p className="text-3xl font-bold text-[#fd6c9e]">{formatCurrency(totalAllocated)}</p>
          <p className="text-sm text-gray-500 mt-1">Alloué ce mois</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-semibold text-gray-800">Dépensé</h3>
          </div>
          <p className="text-3xl font-bold text-red-600">{formatCurrency(totalSpent)}</p>
          <p className="text-sm text-gray-500 mt-1">{Math.round((totalSpent / totalAllocated) * 100)}% du budget</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">{t('remainingBudget')}</h3>
          </div>
          <p className={`text-3xl font-bold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(remaining)}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {Math.round(((totalAllocated - totalSpent) / totalAllocated) * 100)}% restant
          </p>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-800">Budget par Catégorie</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Edit className="w-4 h-4" />
              {isEditing ? 'Terminer' : 'Modifier'}
            </button>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 px-4 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ajouter
            </button>
          </div>
        </div>

        {/* Add Category Form */}
        {showAddForm && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Nouvelle Catégorie</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                value={newCategory.name}
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              >
                <option value="">Sélectionner</option>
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
                type="number"
                placeholder="Budget (MAD)"
                value={newCategory.allocated}
                onChange={(e) => setNewCategory({...newCategory, allocated: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddCategory}
                  className="px-4 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  Ajouter
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {budgetCategories.map((category, index) => {
            const percentage = (category.spent / category.allocated) * 100;
            return (
              <div key={index} className="p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                    <span className="font-medium text-gray-800">{t(category.name)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      {isEditing ? (
                        <input
                          type="number"
                          value={category.allocated}
                          onChange={(e) => handleUpdateBudget(index, 'allocated', parseFloat(e.target.value))}
                          className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                      ) : (
                        <p className="font-semibold text-gray-800">
                          {formatCurrency(category.spent)} / {formatCurrency(category.allocated)}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">{Math.round(percentage)}%</p>
                    </div>
                    {isEditing && (
                      <button
                        onClick={() => handleDeleteCategory(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(category.spent, category.allocated)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};