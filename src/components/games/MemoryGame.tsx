import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Card {
  id: number;
  content: string;
}

interface MemoryGameProps {
    pairs: string[];
    onComplete: () => void;
}

const shuffle = (array: string[]) => {
  return [...array, ...array].sort(() => Math.random() - 0.5);
};

export default function MemoryGame({ pairs, onComplete }: MemoryGameProps) {
  const [cards] = useState<Card[]>(() => 
    shuffle(pairs).map((content, index) => ({ id: index, content }))
  );
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (cards.length > 0 && matched.length === cards.length) {
      const celebrationTimeout = setTimeout(onComplete, 1000);
      return () => clearTimeout(celebrationTimeout);
    }
  }, [matched, cards.length, onComplete]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCardClick = (id: number) => {
    if (isChecking || flipped.includes(id) || matched.includes(id) || flipped.length >= 2) {
      return;
    }

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard && secondCard && firstCard.content === secondCard.content) {
        setMatched(prev => [...prev, firstId, secondId]);
        setFlipped([]);
        setIsChecking(false);
      } else {
        timeoutRef.current = setTimeout(() => {
          setFlipped([]);
          setIsChecking(false);
        }, 1200);
      }
    }
  };

  const isCardFlipped = (id: number) => flipped.includes(id) || matched.includes(id);

  return (
    <div className="flex flex-col items-center justify-center p-4" dir="rtl">
        <h2 className="text-3xl font-bold text-purple-700 mb-6">משחק זיכרון</h2>
        <div className="grid grid-cols-4 gap-4" style={{ perspective: '1200px' }}>
        {cards.map((card) => (
            <motion.div
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className="w-24 h-32 cursor-pointer"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isCardFlipped(card.id) ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            >
            <div className="absolute w-full h-full rounded-lg bg-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                ?
            </div>
            <div
                className="absolute w-full h-full rounded-lg bg-green-400 flex items-center justify-center text-white text-xl font-bold shadow-lg p-2"
                style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: matched.includes(card.id) ? '#4ade80' : '#60a5fa'
                }}
            >
                <AnimatePresence>
                {isCardFlipped(card.id) && (
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                    >
                        {card.content}
                    </motion.span>
                )}
                </AnimatePresence>
            </div>
            </motion.div>
        ))}
        </div>
        {matched.length === cards.length && cards.length > 0 && (
            <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="mt-8">
                <h3 className="text-2xl font-bold text-green-500">כל הכבוד! סיימת את המשחק 🎉</h3>
            </motion.div>
        )}
    </div>
  );
}
