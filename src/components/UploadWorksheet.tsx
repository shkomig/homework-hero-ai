
import { useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { storage } from '../firebase'; // Import Firebase storage
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { analyzeImage } from '../services/vision'; // Assuming you have a vision service

interface UploadWorksheetProps {
  onClose: () => void;
  onUpload: (result: { analysis: string }) => void; // Simplified for now
}

const UploadWorksheet = ({ onClose, onUpload }: UploadWorksheetProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      const storageRef = ref(storage, `worksheets/${file.name}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      // Now, you can optionally pass the downloadURL to a vision API for analysis
      const analysis = await analyzeImage(downloadURL);

      onUpload({ analysis });
    } catch (error) {
      console.error("Upload failed:", error);
      // Show an error message to the user
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-2xl text-center"
      dir="rtl"
    >
      <AnimatePresence mode="wait">
        {isUploading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-24">
            <Loader2 className="w-24 h-24 mx-auto text-primary-500 animate-spin" />
            <p className="mt-4 text-xl font-medium text-gray-700">מנתח את דף העבודה...</p>
            <p className="text-gray-500">זה עשוי לקחת מספר רגעים.</p>
          </motion.div>
        ) : (
          <motion.div key="form">
            <div className="border-4 border-dashed border-primary-300 rounded-2xl p-12 hover:border-primary-500 transition-colors">
              {preview ? (
                <img src={preview} alt="Preview" className="max-w-full h-64 mx-auto rounded-lg object-contain" />
              ) : (
                <div className="space-y-4">
                  <Camera className="w-24 h-24 mx-auto text-primary-400" />
                  <p className="text-xl text-gray-600">גרור קובץ לכאן או לחץ להעלאה</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="inline-block mt-4 px-8 py-3 bg-primary-600 text-white rounded-full cursor-pointer hover:bg-primary-700 transition-colors">
                📸 בחר תמונה
              </label>
            </div>

            <div className="mt-6 flex justify-center gap-4">
              <button onClick={onClose} className="text-gray-600">ביטול</button>
              {file && (
                <button onClick={handleUpload} className="px-8 py-3 bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-colors">
                  העלה ונתח
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default UploadWorksheet;
