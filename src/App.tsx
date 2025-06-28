import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navigation } from './components/Navigation';
import { Chatbot } from './components/Chatbot';
import { TransactionForm } from './components/TransactionForm';
import { Dashboard } from './pages/Dashboard';
import { Budget } from './pages/Budget';
import { Expenses } from './pages/Expenses';
import { Goals } from './pages/Goals';
import { Courses } from './pages/Courses';
import { Simulator } from './pages/Simulator';
import { Community } from './pages/Community';
import { Settings } from './pages/Settings';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Transaction } from './types';
import './i18n/i18n';

function App() {
  const { i18n } = useTranslation();
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('flouss-transactions', []);
  const [isTransactionFormOpen, setIsTransactionFormOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense');

  // Set up RTL support and language handling
  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      document.documentElement.lang = lng;
      document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    };

    handleLanguageChange(i18n.language);
    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  const handleAddTransaction = (type: 'income' | 'expense') => {
    setTransactionType(type);
    setIsTransactionFormOpen(true);
  };

  const handleSubmitTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
        <Navigation />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route 
              path="/dashboard" 
              element={
                <Dashboard 
                  transactions={transactions}
                  onAddTransaction={handleAddTransaction}
                />
              } 
            />
            <Route path="/budget" element={<Budget />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/community" element={<Community />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

        {/* Transaction Form Modal */}
        <TransactionForm
          isOpen={isTransactionFormOpen}
          onClose={() => setIsTransactionFormOpen(false)}
          onSubmit={handleSubmitTransaction}
          type={transactionType}
        />

        {/* Hajar Chatbot */}
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;