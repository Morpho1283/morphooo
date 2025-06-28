import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Target, Plus, MapPin, Plane, Car, Home, Edit, Trash2, Save, X } from 'lucide-react';
import { Notification } from '../components/Notification';

export const Goals: React.FC = () => {
  const { t } = useTranslation();
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: 'Voyage à Agadir',
      target: 8000,
      current: 8000,
      deadline: '2024-06-01',
      icon: <MapPin className="w-6 h-6" />,
      completed: true
    },
    {
      id: 2,
      name: 'Nouvelle Voiture',
      target: 150000,
      current: 45000,
      deadline: '2025-12-01',
      icon: <Car className="w-6 h-6" />,
      completed: false
    },
    {
      id: 3,
      name: 'Voyage en Europe',
      target: 25000,
      current: 8500,
      deadline: '2024-09-01',
      icon: <Plane className="w-6 h-6" />,
      completed: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<number | null>(null);
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    deadline: '',
    icon: 'target'
  });

  const [editGoal, setEditGoal] = useState({
    name: '',
    target: '',
    deadline: '',
    icon: 'target'
  });

  const [savingsAmount, setSavingsAmount] = useState('');
  const [selectedGoalId, setSelectedGoalId] = useState<number | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.target || !newGoal.deadline) return;

    const goal = {
      id: Date.now(),
      name: newGoal.name,
      target: parseFloat(newGoal.target),
      current: 0,
      deadline: newGoal.deadline,
      icon: getIconComponent(newGoal.icon),
      completed: false
    };

    setGoals([...goals, goal]);
    setNewGoal({ name: '', target: '', deadline: '', icon: 'target' });
    setShowForm(false);
  };

  const handleEditGoal = (goalId: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      setEditGoal({
        name: goal.name,
        target: goal.target.toString(),
        deadline: goal.deadline,
        icon: getIconName(goal.icon)
      });
      setEditingGoalId(goalId);
    }
  };

  const handleSaveEdit = () => {
    if (!editGoal.name || !editGoal.target || !editGoal.deadline) return;

    setGoals(goals.map(goal => {
      if (goal.id === editingGoalId) {
        const newTarget = parseFloat(editGoal.target);
        return {
          ...goal,
          name: editGoal.name,
          target: newTarget,
          deadline: editGoal.deadline,
          icon: getIconComponent(editGoal.icon),
          completed: goal.current >= newTarget
        };
      }
      return goal;
    }));

    setEditingGoalId(null);
    setEditGoal({ name: '', target: '', deadline: '', icon: 'target' });
  };

  const handleCancelEdit = () => {
    setEditingGoalId(null);
    setEditGoal({ name: '', target: '', deadline: '', icon: 'target' });
  };

  const handleAddSavings = (goalId: number) => {
    if (!savingsAmount) return;

    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newCurrent = goal.current + parseFloat(savingsAmount);
        return {
          ...goal,
          current: Math.min(newCurrent, goal.target),
          completed: newCurrent >= goal.target
        };
      }
      return goal;
    }));

    setSavingsAmount('');
    setSelectedGoalId(null);
  };

  const handleDeleteGoal = (goalId: number) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'car': return <Car className="w-6 h-6" />;
      case 'plane': return <Plane className="w-6 h-6" />;
      case 'home': return <Home className="w-6 h-6" />;
      case 'map': return <MapPin className="w-6 h-6" />;
      default: return <Target className="w-6 h-6" />;
    }
  };

  const getIconName = (iconComponent: React.ReactNode): string => {
    // Simple way to determine icon name from component
    const iconString = iconComponent?.toString() || '';
    if (iconString.includes('Car')) return 'car';
    if (iconString.includes('Plane')) return 'plane';
    if (iconString.includes('Home')) return 'home';
    if (iconString.includes('MapPin')) return 'map';
    return 'target';
  };

  const totalSaved = goals.reduce((sum, goal) => sum + goal.current, 0);
  const completedGoals = goals.filter(goal => goal.completed).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('goalsTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('goalsMessage')} 💪</p>
      </div>

      {/* Achievement Notification */}
      {completedGoals > 0 && (
        <Notification 
          message={`🎉 Félicitations ! Vous avez atteint ${completedGoals} objectif(s) !`}
          type="success"
        />
      )}

      {/* Goals Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-lg font-semibold text-gray-800">Objectifs Actifs</h3>
          </div>
          <p className="text-3xl font-bold text-[#fd6c9e]">{goals.length}</p>
          <p className="text-sm text-gray-500 mt-1">En cours</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Complétés</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{completedGoals}</p>
          <p className="text-sm text-gray-500 mt-1">Objectif(s) atteint(s)</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-800">Total Épargné</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">{formatCurrency(totalSaved)}</p>
          <p className="text-sm text-gray-500 mt-1">Tous objectifs</p>
        </div>
      </div>

      {/* Add Goal Button */}
      <div className="flex justify-center">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-3 px-6 py-3 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          {t('createGoal')}
        </button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Créer un Nouvel Objectif</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nom de l'objectif"
              value={newGoal.name}
              onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Montant cible (MAD)"
              value={newGoal.target}
              onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
            <input
              type="date"
              value={newGoal.deadline}
              onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            />
            <select
              value={newGoal.icon}
              onChange={(e) => setNewGoal({...newGoal, icon: e.target.value})}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
            >
              <option value="target">🎯 Objectif</option>
              <option value="car">🚗 Voiture</option>
              <option value="plane">✈️ Voyage</option>
              <option value="home">🏠 Maison</option>
              <option value="map">📍 Destination</option>
            </select>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAddGoal}
              className="px-6 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
            >
              Créer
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

      {/* Goals List */}
      <div className="space-y-6">
        {goals.map((goal) => {
          const progress = getProgressPercentage(goal.current, goal.target);
          const isCompleted = goal.completed;
          const isEditing = editingGoalId === goal.id;
          
          return (
            <div
              key={goal.id}
              className={`bg-white rounded-xl p-6 border shadow-sm transition-all hover:shadow-md ${
                isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-3 rounded-lg ${
                    isCompleted ? 'bg-green-100 text-green-600' : 'bg-pink-100 text-[#fd6c9e]'
                  }`}>
                    {goal.icon}
                  </div>
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editGoal.name}
                          onChange={(e) => setEditGoal({...editGoal, name: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                          placeholder="Nom de l'objectif"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="number"
                            value={editGoal.target}
                            onChange={(e) => setEditGoal({...editGoal, target: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                            placeholder="Montant cible"
                          />
                          <input
                            type="date"
                            value={editGoal.deadline}
                            onChange={(e) => setEditGoal({...editGoal, deadline: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                          />
                          <select
                            value={editGoal.icon}
                            onChange={(e) => setEditGoal({...editGoal, icon: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                          >
                            <option value="target">🎯 Objectif</option>
                            <option value="car">🚗 Voiture</option>
                            <option value="plane">✈️ Voyage</option>
                            <option value="home">🏠 Maison</option>
                            <option value="map">📍 Destination</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{goal.name}</h3>
                        <p className="text-sm text-gray-500">
                          Échéance: {new Date(goal.deadline).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {isCompleted && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      ✅ Complété
                    </span>
                  )}
                  {isEditing ? (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveEdit}
                        className="p-2 text-green-600 hover:text-green-700 transition-colors"
                        title="Sauvegarder"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        title="Annuler"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditGoal(goal.id)}
                        className="p-2 text-blue-600 hover:text-blue-700 transition-colors"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {!isEditing && (
                <>
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600">Progression</span>
                      <span className="text-sm font-medium text-gray-800">
                        {formatCurrency(goal.current)} / {formatCurrency(goal.target)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-1000 ${
                          isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-[#fd6c9e] to-purple-500'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{Math.round(progress)}% complété</p>
                  </div>

                  {!isCompleted && (
                    <div className="flex gap-3">
                      {selectedGoalId === goal.id ? (
                        <div className="flex gap-2 flex-1">
                          <input
                            type="number"
                            placeholder="Montant à ajouter"
                            value={savingsAmount}
                            onChange={(e) => setSavingsAmount(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent"
                          />
                          <button
                            onClick={() => handleAddSavings(goal.id)}
                            className="px-4 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
                          >
                            Ajouter
                          </button>
                          <button
                            onClick={() => setSelectedGoalId(null)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            Annuler
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setSelectedGoalId(goal.id)}
                          className="flex-1 px-4 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors"
                        >
                          Ajouter Épargne
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};