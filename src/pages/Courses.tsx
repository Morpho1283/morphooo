import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Play, Clock, Star, Award, ChevronRight, Lock, CheckCircle, Target, TrendingUp, Brain, DollarSign } from 'lucide-react';

export const Courses: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([1, 2, 3]); // Simule des leçons complétées

  const courses = [
    {
      id: 1,
      title: 'Les Fondamentaux de l\'Épargne',
      description: 'Maîtrisez les bases de l\'épargne avec les techniques des experts financiers.',
      duration: '2h 30min',
      level: 'Débutant',
      rating: 4.9,
      completed: false,
      progress: 75,
      lessons: [
        {
          id: 1,
          title: 'La Règle d\'Or : Payez-vous d\'abord',
          content: `
            💡 Principe de "The Richest Man in Babylon"
            
            La règle des 10% :
            • Dès que vous recevez de l'argent, mettez 10% de côté AVANT toute dépense
            • "Une partie de tout ce que vous gagnez vous appartient pour toujours"
            • Automatisez ce processus pour éviter la tentation
            
            Astuce WOW : Créez un compte séparé appelé "Mon Futur Moi" et programmez un virement automatique le jour de votre salaire.
            
            Exercice pratique : Si vous gagnez 8000 MAD, épargnez 800 MAD immédiatement. Vivez avec 7200 MAD.
          `,
          duration: '15 min',
          completed: true
        },
        {
          id: 2,
          title: 'L\'Effet Cumulé : Votre Arme Secrète',
          content: `
            🚀 Inspiré de "The Compound Effect" de Darren Hardy
            
            Le pouvoir des petites actions :
            • 50 MAD/jour = 18,250 MAD/an
            • 100 MAD/jour = 36,500 MAD/an
            • En 10 ans avec 3% d'intérêt = 420,000 MAD !
            
            Astuce WOW : La "Technique du Café" - Économisez le prix d'un café par jour (15 MAD) = 5,475 MAD/an
            
            Défi 30 jours : Trouvez 3 petites dépenses quotidiennes à éliminer. Résultat garanti !
          `,
          duration: '20 min',
          completed: true
        },
        {
          id: 3,
          title: 'Les 6 Comptes qui Changent Tout',
          content: `
            💰 Système de T. Harv Eker ("Secrets of the Millionaire Mind")
            
            Répartition intelligente de vos revenus :
            • 55% - Nécessités (loyer, nourriture, transport)
            • 10% - Épargne long terme (retraite, investissements)
            • 10% - Éducation financière (livres, formations)
            • 10% - Plaisirs (sorties, loisirs)
            • 10% - Dons/Charité (développe l'abondance)
            • 5% - Fonds d'urgence
            
            Astuce WOW : Utilisez des enveloppes physiques ou des comptes séparés pour chaque catégorie.
          `,
          duration: '25 min',
          completed: true
        },
        {
          id: 4,
          title: 'Psychologie de l\'Argent : Vos Croyances Limitantes',
          content: `
            🧠 Basé sur "Rich Dad Poor Dad" de Robert Kiyosaki
            
            Croyances qui vous appauvrissent :
            • "L'argent ne fait pas le bonheur" → "L'argent me donne des options"
            • "Les riches sont égoïstes" → "Je peux être riche ET généreux"
            • "Je ne suis pas doué avec l'argent" → "J'apprends chaque jour"
            
            Exercice de reprogrammation :
            Répétez 3 fois par jour : "Je mérite l'abondance financière et je l'attire naturellement"
            
            Astuce WOW : Tenez un "Journal de Gratitude Financière" - notez 3 choses positives sur votre situation financière chaque soir.
          `,
          duration: '30 min',
          completed: false
        }
      ]
    },
    {
      id: 2,
      title: 'Investissement pour Débutants',
      description: 'Découvrez les secrets des investisseurs millionnaires.',
      duration: '3h 45min',
      level: 'Débutant',
      rating: 4.8,
      completed: false,
      progress: 40,
      lessons: [
        {
          id: 5,
          title: 'La Règle des 72 : Doublez votre Argent',
          content: `
            📈 Formule magique d'Albert Einstein
            
            Comment ça marche :
            • Divisez 72 par le taux d'intérêt annuel
            • Résultat = nombre d'années pour doubler votre capital
            
            Exemples concrets :
            • 3% d'intérêt → 72÷3 = 24 ans pour doubler
            • 6% d'intérêt → 72÷6 = 12 ans pour doubler
            • 9% d'intérêt → 72÷9 = 8 ans pour doubler
            
            Astuce WOW : Avec 10,000 MAD à 7% d'intérêt, vous aurez 20,000 MAD en 10 ans, 40,000 MAD en 20 ans !
            
            Action immédiate : Calculez combien de temps il faut pour doubler votre épargne actuelle.
          `,
          duration: '18 min',
          completed: true
        },
        {
          id: 6,
          title: 'Diversification : Ne Mettez Pas Tous vos Œufs...',
          content: `
            🥚 Principe de Warren Buffett
            
            La règle 60-20-20 :
            • 60% - Investissements sûrs (obligations, épargne)
            • 20% - Actions/Bourse (croissance)
            • 20% - Investissements alternatifs (immobilier, or)
            
            Au Maroc, pensez à :
            • Livrets d'épargne bancaires
            • Assurance-vie
            • Fonds communs de placement
            • Immobilier locatif
            
            Astuce WOW : Commencez avec 500 MAD/mois répartis selon cette règle.
          `,
          duration: '25 min',
          completed: false
        },
        {
          id: 7,
          title: 'L\'Investissement Automatique : Votre Pilote Automatique',
          content: `
            🤖 Technique des millionnaires discrets
            
            Système "Set & Forget" :
            • Programmez des virements automatiques
            • Investissez le même montant chaque mois
            • Profitez de la moyenne des coûts
            
            Avantages psychologiques :
            • Élimine les émotions (peur, avidité)
            • Discipline automatique
            • Croissance constante
            
            Défi 90 jours : Automatisez 200 MAD/mois vers votre épargne. Observez la magie opérer !
          `,
          duration: '22 min',
          completed: false
        }
      ]
    },
    {
      id: 3,
      title: 'Mindset Millionnaire',
      description: 'Développez la mentalité des personnes financièrement libres.',
      duration: '4h 15min',
      level: 'Intermédiaire',
      rating: 4.9,
      completed: false,
      progress: 0,
      lessons: [
        {
          id: 8,
          title: 'Les 7 Habitudes des Gens Riches',
          content: `
            💎 Secrets de "Think and Grow Rich" de Napoleon Hill
            
            Habitude 1 : Ils pensent en termes d'opportunités
            • Problème = Opportunité déguisée
            • "Comment puis-je gagner de l'argent avec ça ?"
            
            Habitude 2 : Ils s'entourent de personnes qui réussissent
            • Votre réseau = Votre patrimoine net
            • Rejoignez des groupes d'investisseurs
            
            Habitude 3 : Ils investissent en eux-mêmes
            • 10% des revenus pour l'éducation
            • Livres, formations, mentors
            
            Exercice : Identifiez 3 personnes financièrement réussies dans votre entourage. Invitez-les à prendre un café.
          `,
          duration: '35 min',
          completed: false
        },
        {
          id: 9,
          title: 'La Loi de l\'Attraction Financière',
          content: `
            ✨ Basé sur "The Secret" et "Ask and It Is Given"
            
            Étapes de manifestation :
            1. Clarté : Définissez exactement combien vous voulez
            2. Visualisation : Voyez-vous avec cet argent
            3. Gratitude : Remerciez comme si vous l'aviez déjà
            4. Action : Agissez comme si c'était inévitable
            
            Technique des "Chèques de l'Univers" :
            • Écrivez-vous un chèque pour le montant désiré
            • Datez-le dans 1 an
            • Regardez-le chaque matin
            
            Affirmation puissante : "L'argent vient à moi facilement et en abondance de sources multiples."
          `,
          duration: '28 min',
          completed: false
        }
      ]
    },
    {
      id: 4,
      title: 'Immobilier et Patrimoine',
      description: 'Construisez votre empire immobilier pas à pas.',
      duration: '5h 30min',
      level: 'Avancé',
      rating: 4.7,
      completed: false,
      progress: 0,
      lessons: [
        {
          id: 10,
          title: 'Votre Premier Investissement Immobilier',
          content: `
            🏠 Stratégie de Robert Kiyosaki
            
            Les 4 piliers de l'immobilier rentable :
            1. Emplacement : Proximité transports, écoles, commerces
            2. Cash-flow positif : Loyer > Charges + Crédit
            3. Potentiel d'appréciation : Zone en développement
            4. Avantages fiscaux : Déductions et amortissements
            
            Calcul de rentabilité :
            • Rendement brut = (Loyer annuel / Prix d'achat) × 100
            • Objectif : Minimum 6% au Maroc
            
            Astuce WOW : Commencez par un studio dans une zone universitaire. Demande locative garantie !
          `,
          duration: '40 min',
          completed: false
        }
      ]
    }
  ];

  const handleLessonComplete = (lessonId: number) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant':
        return 'bg-green-100 text-green-700';
      case 'Intermédiaire':
        return 'bg-yellow-100 text-yellow-700';
      case 'Avancé':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const CourseCard = ({ course }: { course: any }) => (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg ${
            course.completed ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
          }`}>
            {course.completed ? <Award className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                {course.level}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">{course.rating}</span>
              </div>
            </div>
          </div>
        </div>
        {course.completed && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            ✅ Terminé
          </span>
        )}
      </div>

      <p className="text-gray-600 mb-4">{course.description}</p>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          {course.duration}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <BookOpen className="w-4 h-4" />
          {course.lessons.length} leçons
        </div>
      </div>

      {course.progress > 0 && !course.completed && (
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Progression</span>
            <span className="text-sm font-medium text-gray-800">{course.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
      )}

      <button 
        onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
        className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
          course.completed
            ? 'bg-green-100 text-green-700 hover:bg-green-200'
            : course.progress > 0
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-[#fd6c9e] text-white hover:bg-pink-600'
        }`}
      >
        <Play className="w-4 h-4" />
        {selectedCourse === course.id ? 'Masquer les leçons' : 
         course.completed ? 'Revoir' : 
         course.progress > 0 ? 'Continuer' : 'Commencer'}
      </button>

      {/* Lessons */}
      {selectedCourse === course.id && (
        <div className="mt-6 space-y-3 border-t pt-6">
          <h4 className="font-semibold text-gray-800 mb-4">📚 Contenu du cours</h4>
          {course.lessons.map((lesson: any, index: number) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isAccessible = index === 0 || completedLessons.includes(course.lessons[index - 1]?.id);
            
            return (
              <div key={lesson.id} className={`border rounded-lg p-4 ${
                isCompleted ? 'bg-green-50 border-green-200' : 
                isAccessible ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isCompleted ? 'bg-green-100 text-green-600' :
                      isAccessible ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {isCompleted ? <CheckCircle className="w-4 h-4" /> :
                       isAccessible ? <Play className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-800">{lesson.title}</h5>
                      <span className="text-sm text-gray-500">{lesson.duration}</span>
                    </div>
                  </div>
                  {isCompleted && (
                    <span className="text-green-600 text-sm font-medium">✅ Terminé</span>
                  )}
                </div>
                
                {isAccessible && (
                  <div className="mt-4">
                    <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-line">
                      {lesson.content}
                    </div>
                    {!isCompleted && (
                      <button
                        onClick={() => handleLessonComplete(lesson.id)}
                        className="mt-3 px-4 py-2 bg-[#fd6c9e] text-white rounded-lg hover:bg-pink-600 transition-colors text-sm"
                      >
                        Marquer comme terminé
                      </button>
                    )}
                  </div>
                )}
                
                {!isAccessible && (
                  <p className="text-sm text-gray-500 mt-2">
                    🔒 Terminez la leçon précédente pour débloquer
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
  const completedCoursesCount = courses.filter(course => course.completed).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('coursesTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('coursesMessage')} 📚</p>
        <div className="mt-4 text-sm text-gray-600">
          💡 Contenu inspiré des meilleurs livres : Rich Dad Poor Dad, Think and Grow Rich, The Compound Effect, et plus encore !
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">Cours Disponibles</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{courses.length}</p>
          <p className="text-sm text-gray-500 mt-1">Modules d'apprentissage</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-800">Leçons</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">{totalLessons}</p>
          <p className="text-sm text-gray-500 mt-1">Leçons au total</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Complétés</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{completedLessons.length}</p>
          <p className="text-sm text-gray-500 mt-1">Leçons terminées</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-6 h-6 text-[#fd6c9e]" />
            <h3 className="text-lg font-semibold text-gray-800">Expertise</h3>
          </div>
          <p className="text-3xl font-bold text-[#fd6c9e]">{Math.round((completedLessons.length / totalLessons) * 100)}%</p>
          <p className="text-sm text-gray-500 mt-1">Progression globale</p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="space-y-6">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* Motivation Section */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-8 border border-pink-200 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">🚀 Votre Parcours vers la Liberté Financière</h3>
        <p className="text-gray-700 mb-6">
          "La différence entre les riches et les pauvres n'est pas l'argent, c'est l'éducation financière." - Robert Kiyosaki
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl mb-2">📖</div>
            <div className="font-semibold">Apprenez</div>
            <div className="text-gray-600">Acquérez les connaissances</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl mb-2">💪</div>
            <div className="font-semibold">Appliquez</div>
            <div className="text-gray-600">Mettez en pratique</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl mb-2">💰</div>
            <div className="font-semibold">Prospérez</div>
            <div className="text-gray-600">Récoltez les fruits</div>
          </div>
        </div>
      </div>
    </div>
  );
};