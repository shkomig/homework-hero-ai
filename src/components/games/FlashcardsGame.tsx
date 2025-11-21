import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, RotateCw } from 'lucide-react';

interface Flashcard { question: string; answer: string; }
interface FlashcardsGameProps { cards: Flashcard[]; onComplete: () => void; }

export default function FlashcardsGame({ cards, onComplete }: FlashcardsGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studied, setStudied] = useState<number[]>([]);
  const currentCard = cards[currentIndex];
  const progress = ((studied.length / cards.length) * 100).toFixed(0);

  const handleNext = () => {
    if (!studied.includes(currentIndex)) setStudied([...studied, currentIndex]);
    if (currentIndex < cards.length - 1) { setCurrentIndex(currentIndex + 1); setIsFlipped(false); }
    else if (studied.length + 1 === cards.length) onComplete();
  };

  const handlePrev = () => {
    if (currentIndex > 0) { setCurrentIndex(currentIndex - 1); setIsFlipped(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-purple-600">כרטיסייה {currentIndex + 1} מתוך {cards.length}</span>
            <span className="text-sm font-medium text-purple-600">נלמד: {studied.length}/{cards.length}</span>
          </div>
          <div className="w-full bg-white rounded-full h-3 overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>
        <motion.div className="relative w-full h-96 mb-6 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)} whileHover={{ scale: 1.02 }}>
          <motion.div className="absolute w-full h-full" animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.6 }} style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute w-full h-full bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
              <div className="text-sm text-purple-600 font-medium mb-4">שאלה</div>
              <div className="text-2xl font-bold text-center text-gray-800">{currentCard.question}</div>
              <div className="mt-8 text-sm text-gray-500 flex items-center gap-2"><RotateCw className="w-4 h-4" />לחץ להפיכה</div>
            </div>
            <div className="absolute w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <div className="text-sm text-white/80 font-medium mb-4">תשובה</div>
              <div className="text-2xl font-bold text-center text-white">{currentCard.answer}</div>
              <div className="mt-8 text-sm text-white/70 flex items-center gap-2"><RotateCw className="w-4 h-4" />לחץ להפיכה</div>
            </div>
          </motion.div>
        </motion.div>
        <div className="flex gap-4">
          <button onClick={handlePrev} disabled={currentIndex === 0} className="flex-1 bg-white text-purple-600 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
            <ChevronRight className="w-6 h-6" />הקודם
          </button>
          <button onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2">
            {currentIndex === cards.length - 1 && studied.length === cards.length - 1 ? 'סיים' : 'הבא'}<ChevronLeft className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
