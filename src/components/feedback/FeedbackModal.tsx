// src/components/feedback/FeedbackModal.tsx
import { useState } from 'react';

const FeedbackModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [feedback, setFeedback] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Feedback submitted:', feedback); // Replace with actual submission logic
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center" dir="rtl">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        {isSubmitted ? (
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">תודה על המשוב!</h3>
            <button onClick={onClose} className="bg-primary-500 text-white font-bold py-2 px-6 rounded-xl">
              סגור
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="text-2xl font-bold mb-4">נשמח לשמוע ממך!</h3>
            <textarea
              className="w-full p-3 border rounded-lg mb-4"
              rows={5}
              placeholder="ספר/י לנו איך היה ומה אפשר לשפר..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={onClose} className="text-gray-600">
                ביטול
              </button>
              <button type="submit" className="bg-primary-500 text-white font-bold py-2 px-6 rounded-xl">
                שלח משוב
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackModal;
