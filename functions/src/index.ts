
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { GoogleGenerativeAI, Part } from "@google/generative-ai";
import * as Busboy from "busboy";

admin.initializeApp();

// Get your Gemini API key from environment variables
const geminiApiKey = functions.config().gemini.key;
if (!geminiApiKey) {
    console.error("Gemini API key not found. Set it in your Firebase environment config: firebase functions:config:set gemini.key=\"YOUR_API_KEY\"");
}
const genAI = new GoogleGenerativeAI(geminiApiKey);

// The prompt for analyzing the worksheet
const worksheetAnalysisPrompt = `
    Analyze the provided image of a math worksheet and generate a JSON object 
    describing a set of educational activities. The JSON object should follow this structure:

    {
        "subject": "Math",
        "grade": "<target_grade>", // e.g., "First Grade"
        "topics": ["<topic1>", "<topic2>"], // e.g., ["Addition", "Subtraction"]
        "activities": [
            {
                "activity_id": "<unique_id>",
                "activity_type": "<activity_type>", // e.g., "Multiple Choice", "Drag and Drop", "Word Problem"
                "title": "<activity_title>",
                "instructions": "<instructions_for_the_student>",
                "items": [
                    {
                        "item_id": "<unique_item_id>",
                        "question": "<question_text>",
                        "options": ["<option1>", "<option2>", "<option3>"], // For Multiple Choice
                        "correct_answer": "<correct_option>",
                    }
                    // ... more items
                ]
            }
            // ... more activities
        ]
    }

    - The 'subject' should always be 'Math'.
    - The 'grade' should be inferred from the worksheet's complexity.
    - The 'topics' should be a list of mathematical concepts covered.
    - The 'activities' array should contain at least two different activity types based on the worksheet content.
    - The 'question' and 'options' should be directly extracted or logically derived from the worksheet.
    - Ensure the entire output is a single, valid JSON object.
`;

export const analyzeWorksheet = functions.https.onRequest((req, res) => {
    // Use Busboy to handle the multipart/form-data
    const busboy = Busboy({ headers: req.headers });
    let fileBuffer: Buffer | null = null;
    let mimeType: string | null = null;

    busboy.on('file', (fieldname, file, filename) => {
        if (fieldname !== 'worksheetImage') {
            res.status(400).send('Invalid fieldname for image upload.');
            return;
        }

        mimeType = filename.mimeType;
        const chunks: Buffer[] = [];
        file.on('data', (chunk) => {
            chunks.push(chunk);
        });
        file.on('end', () => {
            fileBuffer = Buffer.concat(chunks);
        });
    });

    busboy.on('finish', async () => {
        if (!fileBuffer || !mimeType) {
            return res.status(400).send('No image file provided.');
        }

        try {
            const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

            const imagePart: Part = {
                inlineData: {
                    data: fileBuffer.toString("base64"),
                    mimeType: mimeType
                },
            };

            const result = await model.generateContent([worksheetAnalysisPrompt, imagePart]);
            const responseText = result.response.text();
            
            // Clean the response to ensure it's valid JSON
            const cleanedJson = responseText.replace(/`*json`*/g, "").trim();
            const analysis = JSON.parse(cleanedJson);

            res.status(200).json(analysis);
        } catch (error) {
            console.error("Error analyzing worksheet:", error);
            res.status(500).send("Internal Server Error");
        }
    });

    // The 'end' method of Busboy is listening for the end of the request.
    if (req.rawBody) {
        busboy.end(req.rawBody);
    } else {
        req.pipe(busboy);
    }
});
