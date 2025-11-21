# 📚 Homework Hero AI - תכנית הטמעה מלאה

## ✅ מה בנינו עד כה:

### 1. תשתית בסיסית
- ✅ React + TypeScript + Vite
- ✅ Tailwind CSS עם צבעים מותאמים
- ✅ RTL Support מלא לעברית
- ✅ HomePage עם עיצוב מושלם

### 2. Vertex AI Studio
- ✅ Gemini 3 Pro Assistant
- ✅ System Instructions מקצועיות
- ✅ JSON format מובנה
- ✅ נבדק ועובד!

### 3. Dependencies מותקנות
- ✅ firebase
- ✅ lucide-react  
- ✅ framer-motion
- ✅ tailwindcss

## 🚀 השלבים הבאים:

### Phase 1: Upload Component
```typescript
// src/components/UploadWorksheet.tsx
import { useState } from 'react';
import { Upload, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadWorksheet = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-2xl"
      dir="rtl"
    >
      <div className="border-4 border-dashed border-primary-300 rounded-2xl p-12 text-center hover:border-primary-500 transition-colors">
        {preview ? (
          <img src={preview} alt="Preview" className="max-w-full h-64 mx-auto rounded-lg" />
        ) : (
          <div className="space-y-4">
            <Camera className="w-24 h-24 mx-auto text-primary-400" />
            <p className="text-xl text-gray-600">גרור קובץ לכאן או לחץ להעלאה</p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="inline-block mt-4 px-8 py-3 bg-primary-600 text-white rounded-full cursor-pointer hover:bg-primary-700 transition-colors"
        >
          📸 בחר תמונה
        </label>
      </div>
    </motion.div>
  );
};

export default UploadWorksheet;
```

### Phase 2: Firebase Config
```typescript
// src/config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "symmetric-lock-478719-h0.firebaseapp.com",
  projectId: "symmetric-lock-478719-h0",
  storageBucket: "symmetric-lock-478719-h0.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
```

### Phase 3: Vertex AI Service
```typescript
// src/services/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const SYSTEM_INSTRUCTION = `You are Homework Hero AI Assistant...
(העתק מה-Vertex AI Studio שיצרנו)`;

export async function generateActivities(worksheetText: string, studentAge: number) {
  const model = genAI.getGenerativeModel({
    model: 'gemini-3-pro-preview',
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const prompt = `
עבד את דף העבודה הבא וצור פעילויות למידה:
${worksheetText}

גיל התלמיד: ${studentAge}
`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  return JSON.parse(response);
}
```

### Phase 4: משחקים
```typescript
// src/components/games/MemoryGame.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Card {
  id: number;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame = ({ pairs }: { pairs: string[] }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const gameCards = [...pairs, ...pairs]
      .sort(() => Math.random() - 0.5)
      .map((content, index) => ({
        id: index,
        content,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(gameCards);
  }, [pairs]);

  const handleCardClick = (id: number) => {
    if (flipped.length === 2) return;
    setFlipped([...flipped, id]);
    // Check match logic...
  };

  return (
    <div className="grid grid-cols-4 gap-4" dir="rtl">
      {cards.map((card) => (
        <motion.div
          key={card.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleCardClick(card.id)}
          className="w-24 h-24 bg-primary-500 rounded-xl flex items-center justify-center cursor-pointer text-white text-2xl font-bold"
        >
          {card.isFlipped || card.isMatched ? card.content : '?'}
        </motion.div>
      ))}
    </div>
  );
};
```

## 📁 מבנה התיקיות המלא:
```
homework-hero-ai/
├── src/
│   ├── components/
│   │   ├── HomePage.tsx ✅
│   │   ├── UploadWorksheet.tsx
│   │   ├── games/
│   │   │   ├── MemoryGame.tsx
│   │   │   ├── QuizGame.tsx
│   │   │   └── DragDrop.tsx
│   │   ├── progress/
│   │   │   └── ProgressDashboard.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── services/
│   │   ├── gemini.ts
│   │   ├── ocr.ts
│   │   └── firebase.ts
│   ├── config/
│   │   └── firebase.ts
│   ├── hooks/
│   │   ├── useFirebase.ts
│   │   └── useGemini.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── helpers.ts
│   ├── App.tsx ✅
│   ├── main.tsx ✅
│   └── index.css ✅
├── tailwind.config.js ✅
├── package.json ✅
└── README.md
```

## 🎯 צעדים הבאים:

1. ✅ בנה UploadWorksheet component
2. ✅ הגדר Firebase
3. ✅ חבר Vertex AI
4. ✅ בנה 3 משחקים
5. ✅ הוסף Progress tracking
6. ✅ Deploy ל-Cloud Run

## 🔑 Environment Variables
```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_APP_ID=your_id
VITE_GEMINI_API_KEY=your_gemini_key
VITE_GOOGLE_CLOUD_PROJECT_ID=symmetric-lock-478719-h0
```

## 🚀 הרצה מקומית:
```bash
npm install
npm run dev
```

המערכת תהיה זמינה ב: http://localhost:5173
