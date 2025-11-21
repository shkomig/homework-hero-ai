
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import ProgressDashboard from '../components/progress/ProgressDashboard';
import WorksheetHistory from '../components/history/WorksheetHistory';
import FeedbackModal from '../components/feedback/FeedbackModal';

const HomePage = () => {
  const navigate = useNavigate();
  const { reset } = useAppStore();
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const handleStart = () => {
    reset();
    navigate('/upload');
  };

  // Dummy data for now
  const progressData = { worksheetsCompleted: 5, averageScore: 88, favoriteSubject: 'מתמטיקה' };
  const worksheetHistory = [
    { id: '1', title: 'תרגול כפל', subject: 'מתמטיקה', date: '22/07/2024' },
    { id: '2', title: 'זמנים באנגלית', subject: 'אנגלית', date: '21/07/2024' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-4">הפוך כל דף עבודה למשחק!</h1>
          <p className="text-xl text-gray-600">העלה דף עבודה והבינה המלאכותית שלנו תהפוך אותו לפעילות אינטראקטיבית ומהנה.</p>
        </header>

        <div className="text-center mb-12">
          <button 
            onClick={handleStart}
            className="px-10 py-5 bg-primary-500 text-white font-bold rounded-full shadow-lg hover:bg-primary-600 transition-transform transform hover:scale-105"
          >
            התחל עכשיו!
          </button>
        </div>

        <div className="space-y-8">
          <ProgressDashboard data={progressData} />
          <WorksheetHistory worksheets={worksheetHistory} />
        </div>

        <footer className="text-center mt-12">
          <button onClick={() => setIsFeedbackModalOpen(true)} className="text-primary-500 hover:underline">
            יש לך משוב? נשמח לשמוע!
          </button>
        </footer>
      </div>
      <FeedbackModal isOpen={isFeedbackModalOpen} onClose={() => setIsFeedbackModalOpen(false)} />
    </div>
  );
};

export default HomePage;
