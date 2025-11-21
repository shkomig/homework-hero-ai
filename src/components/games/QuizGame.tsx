// src/components/games/QuizGame.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';

interface Question {
  question: string;
  options: string[];
  answer: string;
}

const QuizGame = ({ questions }: { questions: Question[] }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswerOptionClick = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl text-center" dir="rtl">
      {showScore ? (
        <div className="text-2xl font-bold">
          כל הכבוד! סיימת את המשחק.
          <br />
          הציון שלך הוא {score} מתוך {questions.length}
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="text-2xl font-bold mb-2">שאלה {currentQuestion + 1}/{questions.length}</div>
            <p className="text-lg">{questions[currentQuestion].question}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {questions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswerOptionClick(option === questions[currentQuestion].answer)}
                className="bg-primary-500 text-white font-bold py-4 px-6 rounded-xl text-lg"
              >
                {option}
              </motion.button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default QuizGame;
