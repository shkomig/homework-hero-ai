// src/components/progress/ProgressDashboard.tsx
import React from 'react';

interface ProgressData {
  worksheetsCompleted: number;
  averageScore: number;
  favoriteSubject: string;
}

const ProgressDashboard = ({ data }: { data: ProgressData }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full" dir="rtl">
      <h3 className="text-2xl font-bold mb-4 text-center">לוח התקדמות</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-blue-100 rounded-xl">
          <p className="text-4xl font-bold">{data.worksheetsCompleted}</p>
          <p className="text-gray-600">דפי עבודה שהושלמו</p>
        </div>
        <div className="p-4 bg-green-100 rounded-xl">
          <p className="text-4xl font-bold">{data.averageScore}%</p>
          <p className="text-gray-600">ציון ממוצע</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded-xl">
          <p className="text-2xl font-bold">{data.favoriteSubject}</p>
          <p className="text-gray-600">נושא אהוב</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
