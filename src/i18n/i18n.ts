import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      // Navigation
      dashboard: "Tableau de bord",
      budget: "Budget",
      expenses: "Dépenses",
      goals: "Objectifs",
      courses: "Cours Financiers",
      simulator: "Simulateur",
      community: "Communauté",
      settings: "Paramètres",
      
      // Dashboard
      welcome: "Bienvenue sur Flouss",
      welcomeMessage: "Bravo ! Chaque dirham compte. Continue à avancer.",
      congratsGoal: "Félicitations ! Tu viens d'atteindre 10% de ton objectif d'épargne.",
      totalBalance: "Solde Total",
      monthlyIncome: "Revenus Mensuels",
      monthlyExpenses: "Dépenses Mensuelles",
      savingsGoal: "Objectif d'Épargne",
      quickActions: "Actions Rapides",
      addIncome: "Ajouter Revenu",
      addExpense: "Ajouter Dépense",
      recentTransactions: "Transactions Récentes",
      viewAll: "Voir Tout",
      noTransactions: "Aucune transaction",
      addFirstTransaction: "Ajoutez votre première transaction",
      
      // Budget
      budgetTitle: "Planifie ton Budget",
      budgetMessage: "Planifie ton mois, sois le boss de tes finances",
      setBudget: "Définir Budget",
      remainingBudget: "Budget Restant",
      
      // Expenses
      expensesTitle: "Analyse tes Dépenses",
      expensesMessage: "Analyse où va ton argent et réduis ce qui est inutile.",
      addExpense: "Ajouter Dépense",
      recentExpenses: "Dépenses Récentes",
      
      // Goals
      goalsTitle: "Tes Objectifs Financiers",
      goalsMessage: "Fixe-toi des objectifs clairs. Tu es capable",
      goalAchieved: "Objectif atteint : Voyage à Agadir économisé avec succès !",
      createGoal: "Créer Objectif",
      
      // Courses
      coursesTitle: "Formation Financière",
      coursesMessage: "Apprends à investir, gérer et multiplier ton argent.",
      startCourse: "Commencer le Cours",
      
      // Simulator
      simulatorTitle: "Simulateur d'Investissement",
      simulatorMessage: "Simule tes gains futurs selon tes épargnes mensuelles.",
      runSimulation: "Lancer Simulation",
      
      // Community
      communityTitle: "Communauté Flouss",
      communityMessage: "Inspire-toi des autres, partage tes victoires",
      shareSuccess: "Partager Succès",
      
      // Settings
      settingsTitle: "Paramètres",
      settingsMessage: "Personnalise ton expérience selon ton style de vie.",
      language: "Langue",
      currency: "Devise",
      notifications: "Notifications",
      
      // Common
      save: "Enregistrer",
      cancel: "Annuler",
      add: "Ajouter",
      edit: "Modifier",
      delete: "Supprimer",
      amount: "Montant",
      category: "Catégorie",
      description: "Description",
      date: "Date",
      
      // Categories
      food: "Alimentation",
      transport: "Transport",
      shopping: "Shopping",
      entertainment: "Divertissement",
      bills: "Factures",
      healthcare: "Santé",
      education: "Éducation",
      other: "Autre",
      salary: "Salaire",
      freelance: "Freelance",
      investment: "Investissement",
    },
  },
  en: {
    translation: {
      // Navigation
      dashboard: "Dashboard",
      budget: "Budget",
      expenses: "Expenses",
      goals: "Goals",
      courses: "Financial Courses",
      simulator: "Simulator",
      community: "Community",
      settings: "Settings",
      
      // Dashboard
      welcome: "Welcome to Flouss",
      welcomeMessage: "Great! Every dirham counts. Keep moving forward.",
      congratsGoal: "Congratulations! You've reached 10% of your savings goal.",
      totalBalance: "Total Balance",
      monthlyIncome: "Monthly Income",
      monthlyExpenses: "Monthly Expenses",
      savingsGoal: "Savings Goal",
      quickActions: "Quick Actions",
      addIncome: "Add Income",
      addExpense: "Add Expense",
      recentTransactions: "Recent Transactions",
      viewAll: "View All",
      noTransactions: "No transactions",
      addFirstTransaction: "Add your first transaction",
      
      // Budget
      budgetTitle: "Plan Your Budget",
      budgetMessage: "Plan your month, be the boss of your finances",
      setBudget: "Set Budget",
      remainingBudget: "Remaining Budget",
      
      // Expenses
      expensesTitle: "Analyze Your Expenses",
      expensesMessage: "Analyze where your money goes and reduce what's unnecessary.",
      addExpense: "Add Expense",
      recentExpenses: "Recent Expenses",
      
      // Goals
      goalsTitle: "Your Financial Goals",
      goalsMessage: "Set clear goals for yourself. You can do it",
      goalAchieved: "Goal achieved: Trip to Agadir successfully saved!",
      createGoal: "Create Goal",
      
      // Courses
      coursesTitle: "Financial Education",
      coursesMessage: "Learn to invest, manage and multiply your money.",
      startCourse: "Start Course",
      
      // Simulator
      simulatorTitle: "Investment Simulator",
      simulatorMessage: "Simulate your future gains based on your monthly savings.",
      runSimulation: "Run Simulation",
      
      // Community
      communityTitle: "Flouss Community",
      communityMessage: "Get inspired by others, share your victories",
      shareSuccess: "Share Success",
      
      // Settings
      settingsTitle: "Settings",
      settingsMessage: "Customize your experience according to your lifestyle.",
      language: "Language",
      currency: "Currency",
      notifications: "Notifications",
      
      // Common
      save: "Save",
      cancel: "Cancel",
      add: "Add",
      edit: "Edit",
      delete: "Delete",
      amount: "Amount",
      category: "Category",
      description: "Description",
      date: "Date",
      
      // Categories
      food: "Food & Dining",
      transport: "Transportation",
      shopping: "Shopping",
      entertainment: "Entertainment",
      bills: "Bills & Utilities",
      healthcare: "Healthcare",
      education: "Education",
      other: "Other",
      salary: "Salary",
      freelance: "Freelance",
      investment: "Investment",
    },
  },
  ar: {
    translation: {
      // Navigation
      dashboard: "لوحة التحكم",
      budget: "الميزانية",
      expenses: "المصاريف",
      goals: "الأهداف",
      courses: "الدورات المالية",
      simulator: "المحاكي",
      community: "المجتمع",
      settings: "الإعدادات",
      
      // Dashboard
      welcome: "أهلاً بك في فلوس",
      welcomeMessage: "أحسنت! كل درهم مهم. استمر في التقدم.",
      congratsGoal: "تهانينا! لقد وصلت إلى 10% من هدف الادخار.",
      totalBalance: "الرصيد الإجمالي",
      monthlyIncome: "الدخل الشهري",
      monthlyExpenses: "المصاريف الشهرية",
      savingsGoal: "هدف الادخار",
      quickActions: "إجراءات سريعة",
      addIncome: "إضافة دخل",
      addExpense: "إضافة مصروف",
      recentTransactions: "المعاملات الأخيرة",
      viewAll: "عرض الكل",
      noTransactions: "لا توجد معاملات",
      addFirstTransaction: "أضف معاملتك الأولى",
      
      // Budget
      budgetTitle: "خطط ميزانيتك",
      budgetMessage: "خطط لشهرك، كن سيد أموالك",
      setBudget: "تحديد الميزانية",
      remainingBudget: "الميزانية المتبقية",
      
      // Expenses
      expensesTitle: "حلل مصاريفك",
      expensesMessage: "حلل أين تذهب أموالك وقلل ما هو غير ضروري.",
      addExpense: "إضافة مصروف",
      recentExpenses: "المصاريف الأخيرة",
      
      // Goals
      goalsTitle: "أهدافك المالية",
      goalsMessage: "ضع لنفسك أهدافاً واضحة. أنت قادر",
      goalAchieved: "تم تحقيق الهدف: رحلة أكادير تم توفيرها بنجاح!",
      createGoal: "إنشاء هدف",
      
      // Courses
      coursesTitle: "التعليم المالي",
      coursesMessage: "تعلم كيفية الاستثمار وإدارة ومضاعفة أموالك.",
      startCourse: "بدء الدورة",
      
      // Simulator
      simulatorTitle: "محاكي الاستثمار",
      simulatorMessage: "محاكاة مكاسبك المستقبلية حسب مدخراتك الشهرية.",
      runSimulation: "تشغيل المحاكاة",
      
      // Community
      communityTitle: "مجتمع فلوس",
      communityMessage: "استلهم من الآخرين، شارك انتصاراتك",
      shareSuccess: "مشاركة النجاح",
      
      // Settings
      settingsTitle: "الإعدادات",
      settingsMessage: "خصص تجربتك حسب نمط حياتك.",
      language: "اللغة",
      currency: "العملة",
      notifications: "الإشعارات",
      
      // Common
      save: "حفظ",
      cancel: "إلغاء",
      add: "إضافة",
      edit: "تعديل",
      delete: "حذف",
      amount: "المبلغ",
      category: "الفئة",
      description: "الوصف",
      date: "التاريخ",
      
      // Categories
      food: "الطعام والمطاعم",
      transport: "المواصلات",
      shopping: "التسوق",
      entertainment: "الترفيه",
      bills: "الفواتير والخدمات",
      healthcare: "الرعاية الصحية",
      education: "التعليم",
      other: "أخرى",
      salary: "الراتب",
      freelance: "العمل الحر",
      investment: "الاستثمار",
    },
  },
};

i18next
  .use(initReactI18next)
  .init({
    lng: 'fr',
    fallbackLng: 'fr',
    debug: false,
    resources,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18next;