
import { useNavigate } from 'react-router-dom';
import UploadWorksheet from '../components/UploadWorksheet';
import { useAppStore } from '../store';

const UploadPage = () => {
  const navigate = useNavigate();
  const { setAnalysisResult } = useAppStore();

  const handleUploadComplete = (result: { analysis: string }) => {
    // Normally, we'd get a unique ID from the backend
    const newWorksheetId = `worksheet-${Date.now()}`;
    setAnalysisResult(JSON.parse(result.analysis), newWorksheetId);
    navigate(`/activities/${newWorksheetId}`);
  };

  return (
    <UploadWorksheet 
      onClose={() => navigate('/')}
      onUpload={handleUploadComplete} 
    />
  );
};

export default UploadPage;
