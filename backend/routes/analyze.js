const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

router.post('/', async (req, res) => {
  try {
    const { image } = req.body;
    
    if (!image) {
      return res.status(400).json({ error: 'No image provided' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in backend/.env' });
    }

    // Extract base64 data
    const base64Data = image.split(',')[1];
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    Analyze this image of plastic waste.
    Identify the material type (e.g., PET, HDPE, LDPE, PP, PS, PVC, or Unknown).
    Provide the output STRICTLY as a JSON object with the following structure, and do not include any markdown formatting like \`\`\`json:
    {
      "materialType": "PETE",
      "fullName": "Polymer Name",
      "confidence": "95%",
      "classificationId": "1",
      "specificGravity": "1.38 g/cm³",
      "thermalTolerance": "250 °C",
      "reusability": "Optimal",
      "hazardRating": "Minimal",
      "typicalUsage": "Beverage Containers",
      "lifecycleOutputs": ["Item 1", "Item 2"],
      "handlingProtocol": "Wash and dry...",
      "averageBid": "₹45 - ₹55 / kg",
      "marketPulse": "Surging",
      "weeklyShift": "+5.2%"
    }
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg"
        }
      }
    ]);

    const responseText = result.response.text();
    // Clean up potential markdown formatting if Gemini still includes it
    const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const analysisData = JSON.parse(cleanedText);
    res.json(analysisData);

  } catch (error) {
    console.error('Error analyzing image:', error);
    res.status(500).json({ error: 'Failed to analyze image' });
  }
});

module.exports = router;
