
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import { useAppStore } from "./store";
import ProcessingScreen from "./components/ProcessingScreen";

function App() {
  const { worksheetResult, error, clearState, setCurrentScreen } = useAppStore();
  const isProcessing = useAppStore((state) => state.isProcessing);

  const handleProcessingComplete = () => {
    if (worksheetResult) {
      setCurrentScreen("activities");
    }
  };

  if (isProcessing || error) {
    return (
      <ProcessingScreen
        isProcessing={isProcessing}
        error={error}
        isComplete={!isProcessing && !error}
      />
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/activities/:worksheetId" element={<ActivitiesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
