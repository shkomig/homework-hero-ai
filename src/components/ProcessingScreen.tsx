import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface ProcessingScreenProps {
  isProcessing: boolean;
  error: string | null;
  isComplete: boolean;
}

export default function ProcessingScreen({ isProcessing, error, isComplete }: ProcessingScreenProps) {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 flex flex-col items-center justify-center z-50" dir="rtl">
      <motion.div
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: -50 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      >
        {isProcessing && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <Loader className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">מעבד את דף העבודה...</h2>
            <p className="text-gray-600">זה עשוי לקחת מספר רגעים. תודה על סבלנותך!</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-red-700 mb-2">אופס, משהו השתבש!</h2>
            <p className="text-gray-600 bg-red-100 p-3 rounded-lg">{error}</p>
          </motion.div>
        )}

        {isComplete && !isProcessing && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-green-700 mb-2">העיבוד הושלם!</h2>
            <p className="text-gray-600">הפעילויות מוכנות עבורך.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
