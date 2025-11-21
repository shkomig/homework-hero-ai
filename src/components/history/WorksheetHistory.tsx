// src/components/history/WorksheetHistory.tsx
import React from 'react';

interface Worksheet {
  id: string;
  title: string;
  date: string;
  subject: string;
}

const WorksheetHistory = ({ worksheets }: { worksheets: Worksheet[] }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full" dir="rtl">
      <h3 className="text-2xl font-bold mb-4 text-center">היסטוריית דפי עבודה</h3>
      <div className="space-y-4">
        {worksheets.length > 0 ? (
          worksheets.map((worksheet) => (
            <div key={worksheet.id} className="p-4 border rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold">{worksheet.title}</p>
                <p className="text-sm text-gray-500">{worksheet.subject} - {worksheet.date}</p>
              </div>
              <button className="bg-primary-500 text-white font-bold py-2 px-4 rounded-xl">
                צפה
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">לא נמצאו דפי עבודה קודמים.</p>
        )}
      </div>
    </div>
  );
};

export default WorksheetHistory;
