import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper for lazy Gemini initialization
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing');
  }
  return new GoogleGenAI({ apiKey });
}

// AI Assistant endpoint for SANAD Student Research Structuring
app.post('/api/ai-assistant', async (req, res) => {
  try {
    const { topic, field, type } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Research topic is required' });
    }

    const ai = getGenAI();
    const prompt = `أنت مستشار أكاديمي خبير في منصة "سند للخدمات الطلابية" بالمملكة العربية السعودية.
يرغب طالب في إعداد بحث في تخصص (${field || 'عام'}) بعنوان أو فكرة: "${topic}".

قم بتوليد استجابة JSON دقيقة باللغة العربية تحتوي على الهيكل التالي:
{
  "suggestedTitles": ["عنوان صريح وواضح 1", "عنوان 2", "عنوان 3"],
  "outline": [
    { "title": "الفصل الأول: ...", "points": ["نقطة 1", "نقطة 2", "نقطة 3"] },
    { "title": "الفصل الثاني: ...", "points": ["نقطة 1", "نقطة 2", "نقطة 3"] },
    { "title": "الفصل الثالث: ...", "points": ["نقطة 1", "نقطة 2", "نقطة 3"] }
  ],
  "methodologyRecommendation": "توصية منهجية دقيقة للبحث",
  "citationsFormatHint": "توجيه حول نظام المراجع المناسب (APA / IEEE / Harvard)",
  "keyKeywords": ["كلمة 1", "كلمة 2", "كلمة 3"]
}

أرجِع كود JSON خالص فقط بدون مارك داون وبدون أي شرح إضافي.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (text) {
      const parsed = JSON.parse(text);
      return res.json(parsed);
    }

    throw new Error('Empty response from AI model');
  } catch (error: any) {
    console.error('Error in /api/ai-assistant:', error?.message || error);
    // Return structured fallback for graceful UX
    return res.json({
      suggestedTitles: [
        `أثر وتطبيقات ${req.body.topic || 'المشروع'} في البيئة السعودية الحديثة`,
        `دراسة تحليلية وتقنية لمشروع: ${req.body.topic || 'البحث الأكاديمي'}`,
        `تطوير آلية مبتكرة في تخصص ${req.body.field || 'التقنية'}`
      ],
      outline: [
        { title: 'الفصل الأول: الإطار العام والدراسة', points: ['المقدمة والمشكلة', 'الأسئلة والأهداف', 'الأهمية والحدود'] },
        { title: 'الفصل الثاني: الإطار النظري', points: ['المفاهيم الأساسية', 'الدراسات السابقة', 'الفجوة البحثية'] },
        { title: 'الفصل الثالث: المنهجية والتطبيق', points: ['أدوات الجمع والتحليل', 'النتائج والمناقشة', 'التوصيات والمراجع'] }
      ],
      methodologyRecommendation: 'المنهج الوصفي التحليلي مع التحليل الإحصائي المعتمد.',
      citationsFormatHint: 'توثيق نظام APA 7 / IEEE الرسمي.',
      keyKeywords: [req.body.topic || 'أبحاث', 'سند للخدمات الطلابية', 'جامعات المملكة']
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SANAD Student Services Dev Server running on http://localhost:${PORT}`);
  });
}

startServer();
