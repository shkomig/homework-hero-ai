import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { GripVertical, Check, X } from 'lucide-react';

interface OrderingGameProps {
  question: string;
  items: string[];
  correctOrder: number[];
  onComplete: (score: number) => void;
}

export default function OrderingGame({ question, items, correctOrder, onComplete }: OrderingGameProps) {
  const [orderedItems, setOrderedItems] = useState(items.map((item, index) => ({ id: index, text: item })));
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const checkOrder = () => {
    const userOrder = orderedItems.map((item) => item.id);
    const correct = JSON.stringify(userOrder) === JSON.stringify(correctOrder);
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => onComplete(correct ? 100 : 0), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-6" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">סדרו את השלבים בסדר הנכון! 📊</h2>
          <p className="text-lg text-gray-700 text-center mb-6">{question}</p>
          <div className="mb-6">
            <div className="text-sm text-gray-600 mb-4">גררו את הפריטים למיקום הנכון:</div>
            <Reorder.Group axis="y" values={orderedItems} onReorder={setOrderedItems} className="space-y-3">
              {orderedItems.map((item, index) => (
                <Reorder.Item key={item.id} value={item}>
                  <motion.div className={`bg-white border-2 rounded-xl p-4 cursor-move flex items-center gap-3 hover:shadow-md transition-shadow ${showResult ? (correctOrder[index] === item.id ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`} whileHover={{ scale: 1.02 }} whileDrag={{ scale: 1.05 }}>
                    <GripVertical className="w-6 h-6 text-gray-400" />
                    <div className="flex-1"><span className="font-medium text-gray-800">{item.text}</span></div>
                    {showResult && (correctOrder[index] === item.id ? <Check className="w-6 h-6 text-green-600" /> : <X className="w-6 h-6 text-red-600" />)}
                  </motion.div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
          {!showResult ? (
            <button onClick={checkOrder} className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all">בדוק את הסדר</button>
          ) : (
            <div className={`w-full py-4 rounded-xl font-bold text-lg text-center ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
              {isCorrect ? '🎉 מצוין! הסדר נכון!' : '❌ לא נכון, נסה שוב'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
