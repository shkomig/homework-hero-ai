
import { useNavigate } from 'react-router-dom';
import ActivitiesScreen from '../components/ActivitiesScreen';
import { useAppStore } from '../store';

const ActivitiesPage = () => {
  const navigate = useNavigate();
  const { analysisResult, reset } = useAppStore();

  // This is a fallback for if the user directly navigates to the page
  // In a real app, you might fetch the analysis from a server here
  if (!analysisResult) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-lg">Analysis data not found. Please start over.</p>
        <button onClick={() => navigate('/')} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
          Go Home
        </button>
      </div>
    );
  }

  const { activities, subject, grade, topics } = analysisResult;
  const metadata = { subject, grade, topics };

  return (
    <ActivitiesScreen 
      activities={activities}
      metadata={metadata}
      onBack={reset}
    />
  );
};

export default ActivitiesPage;
