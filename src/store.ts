
import { create } from 'zustand';
import { WorksheetAnalysis, Activity } from './types';

type Screen = 'home' | 'processing' | 'activities';

interface AppState {
  currentScreen: Screen;
  analysisResult: WorksheetAnalysis | null;
  worksheetId: string | null; 
  selectedActivity: Activity | null;
  setCurrentScreen: (screen: Screen) => void;
  setAnalysisResult: (result: WorksheetAnalysis, worksheetId: string) => void;
  setSelectedActivity: (activity: Activity | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'home',
  analysisResult: null,
  worksheetId: null,
  selectedActivity: null,
  setCurrentScreen: (screen) => set({ currentScreen: screen }),
  setAnalysisResult: (result, worksheetId) => set({ 
    analysisResult: result, 
    worksheetId: worksheetId, 
    currentScreen: 'activities' 
  }),
  setSelectedActivity: (activity) => set({ selectedActivity: activity }),
  reset: () => set({ currentScreen: 'home', analysisResult: null, worksheetId: null, selectedActivity: null }),
}));
