import { Home } from 'lucide-react';
import { useAppStore } from '../store';
import { Activity, MemoryGameData, QuizGameData, FlashcardsGameData, OrderingGameData } from '../types';
import MemoryGame from './games/MemoryGame';
import QuizGame from './games/QuizGame';
import FlashcardsGame from './games/FlashcardsGame';
import OrderingGame from './games/OrderingGame';

interface ActivitiesScreenProps {
  activities: Activity[];
  metadata?: { subject?: string; grade?: string; topics?: string[] };
  onBack: () => void;
}

export default function ActivitiesScreen({ activities, metadata, onBack }: ActivitiesScreenProps) {
  const { selectedActivity, setSelectedActivity } = useAppStore();

  if (selectedActivity) {
    const handleComplete = () => { setSelectedActivity(null); };

    switch (selectedActivity.type) {
      case 'memory': return <MemoryGame key={selectedActivity.id} pairs={(selectedActivity.data as MemoryGameData)?.pairs || []} onComplete={handleComplete} />;
      case 'quiz': return <QuizGame key={selectedActivity.id} questions={(selectedActivity.data as QuizGameData)?.questions || []} onComplete={handleComplete} />;
      case 'flashcards': return <FlashcardsGame key={selectedActivity.id} cards={(selectedActivity.data as FlashcardsGameData)?.cards || []} onComplete={handleComplete} />;
      case 'ordering': return <OrderingGame key={selectedActivity.id} question={(selectedActivity.data as OrderingGameData)?.question || ''} items={(selectedActivity.data as OrderingGameData)?.items || []} correctOrder={(selectedActivity.data as OrderingGameData)?.correctOrder || []} onComplete={handleComplete} />;
      default: return null;
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'memory': return '🧩';
      case 'quiz': return '🎯';
      case 'flashcards': return '📚';
      case 'ordering': return '📈';
      default: return '🎮';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium">
            <Home className="w-5 h-5" />חזרה לדף הבית
          </button>
          <h1 className="text-3xl font-bold text-purple-800">בחר איך לתרגל! 🎮</h1>
        </div>

        {metadata && (
          <div className="bg-white/80 rounded-xl p-4 mb-6 flex gap-4 items-center justify-center">
            {metadata.subject && <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg font-medium">📖 {metadata.subject}</span>}
            {metadata.grade && <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium">🎯 {metadata.grade}</span>}
            {metadata.topics && metadata.topics.length > 0 && <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium">📝 {metadata.topics.join(', ')}</span>}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <button key={activity.id} onClick={() => setSelectedActivity(activity)} className={`${activity.color} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex flex-col items-center gap-4`}>
              <div className="text-6xl">{getActivityIcon(activity.type)}</div>
              <h3 className="text-xl font-bold">{activity.title}</h3>
              <p className="text-sm opacity-90 text-center">{activity.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="bg-yellow-100 border-2 border-yellow-300 rounded-xl p-4 inline-block">
            <p className="text-yellow-800 font-bold flex items-center gap-2 justify-center">
              🏆 כל המשחקים מבוססים על דף שיעוריך!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
