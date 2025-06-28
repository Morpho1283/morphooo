import React from 'react';
import { useTranslation } from 'react-i18next';
import { Users, MessageCircle, Trophy, Heart, Share2 } from 'lucide-react';

export const Community: React.FC = () => {
  const { t } = useTranslation();

  const communityPosts = [
    {
      id: 1,
      user: 'Amina K.',
      avatar: '👩‍💼',
      content: 'J\'ai enfin atteint mon objectif de 50,000 MAD pour mon fonds d\'urgence ! 6 mois d\'épargne régulière ont payé 💪',
      likes: 24,
      comments: 8,
      timeAgo: '2h'
    },
    {
      id: 2,
      user: 'Youssef M.',
      avatar: '👨‍💻',
      content: 'Conseil du jour : Automatisez vos épargnes ! J\'ai configuré un virement automatique de 1000 MAD chaque mois. Plus besoin d\'y penser 🤖',
      likes: 18,
      comments: 12,
      timeAgo: '5h'
    },
    {
      id: 3,
      user: 'Fatima Z.',
      avatar: '👩‍🎓',
      content: 'Première fois que j\'investis en bourse ! Petit montant pour commencer mais je suis excitée d\'apprendre 📈',
      likes: 31,
      comments: 15,
      timeAgo: '1j'
    },
    {
      id: 4,
      user: 'Omar B.',
      avatar: '👨‍🏫',
      content: 'Astuce budget : J\'utilise la règle 50/30/20 (besoins/envies/épargne) depuis 3 mois et ça marche parfaitement !',
      likes: 42,
      comments: 20,
      timeAgo: '2j'
    }
  ];

  const achievements = [
    { name: 'Amina K.', achievement: 'Premier objectif atteint', icon: '🏆' },
    { name: 'Youssef M.', achievement: '6 mois d\'épargne continue', icon: '🔥' },
    { name: 'Fatima Z.', achievement: 'Premier investissement', icon: '🌟' },
    { name: 'Omar B.', achievement: 'Mentor de la semaine', icon: '👨‍🏫' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('communityTitle')}</h1>
        <p className="text-gray-600 text-lg">{t('communityMessage')} 💬</p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
          <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <p className="text-2xl font-bold text-gray-800">1,247</p>
          <p className="text-sm text-gray-500">Membres actifs</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
          <MessageCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <p className="text-2xl font-bold text-gray-800">3,892</p>
          <p className="text-sm text-gray-500">Messages partagés</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
          <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
          <p className="text-2xl font-bold text-gray-800">156</p>
          <p className="text-sm text-gray-500">Objectifs atteints</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
          <Heart className="w-8 h-8 text-red-600 mx-auto mb-3" />
          <p className="text-2xl font-bold text-gray-800">8,234</p>
          <p className="text-sm text-gray-500">Encouragements</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Community Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Share2 className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Partager un Succès</h3>
            </div>
            <textarea
              placeholder="Partagez votre réussite financière avec la communauté..."
              className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
            <div className="flex justify-end mt-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                {t('shareSuccess')}
              </button>
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {communityPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{post.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-800">{post.user}</span>
                      <span className="text-sm text-gray-500">• {post.timeAgo}</span>
                    </div>
                    <p className="text-gray-700 mb-4">{post.content}</p>
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Achievements */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <h3 className="text-lg font-semibold text-gray-800">Réussites Récentes</h3>
            </div>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <p className="font-medium text-gray-800">{achievement.name}</p>
                    <p className="text-sm text-gray-600">{achievement.achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips of the Day */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">💡 Conseil du Jour</h4>
            <p className="text-gray-700 text-sm">
              "La règle des 24 heures : Attendez 24h avant tout achat non essentiel de plus de 500 MAD. 
              Vous serez surpris de voir combien d'achats impulsifs vous éviterez !"
            </p>
          </div>

          {/* Community Guidelines */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">📋 Règles de la Communauté</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Soyez respectueux et bienveillants</li>
              <li>• Partagez des conseils constructifs</li>
              <li>• Célébrez les réussites des autres</li>
              <li>• Pas de promotion de produits</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};