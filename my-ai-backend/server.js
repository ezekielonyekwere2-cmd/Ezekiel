require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenAI, Type } = require("@google/generative-ai");

const app = express();
const port = process.env.PORT || 3001;

// Middleware
// In production, you should restrict the origin to your frontend's domain.
// Example: app.use(cors({ origin: 'https://your-frontend-domain.com' }));
app.use(cors()); 
app.use(express.json());

// Check for API key on startup
if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Health check endpoint
app.get('/', (req, res) => {
    res.send('KielTech AI Backend is running!');
});

// Endpoint for generating project ideas
app.post('/api/generate-ideas', async (req, res) => {
    const { technology } = req.body;

    if (!technology) {
        return res.status(400).json({ error: 'Technology field is required' });
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the technology "${technology}", generate 3 innovative project ideas. Each idea should have a catchy title and a short, one-sentence description.`,
            config: {
                systemInstruction: "You are a creative tech strategist who excels at brainstorming innovative project ideas. For any given technology, you provide concise, catchy, and inspiring ideas.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: {
                                type: Type.STRING,
                                description: "The catchy title of the project idea.",
                            },
                            description: {
                                type: Type.STRING,
                                description: "A short, one-sentence description of the project.",
                            },
                        },
                        required: ["title", "description"],
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        res.setHeader('Content-Type', 'application/json');
        res.send(jsonText);

    } catch (error) {
        console.error("Error in /api/generate-ideas:", error);
        res.status(500).json({ error: 'Failed to generate project ideas from Gemini API.' });
    }
});

// Endpoint for generating a website
app.post('/api/generate-website', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt field is required' });
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate the code for a single-page website based on the following description: "${prompt}".
            Use modern design principles, including good color contrast, readable fonts, and a clean layout.
            The website should be visually appealing, responsive, and self-contained in a single HTML file.
            Provide the complete HTML body content, CSS styles, and any necessary JavaScript.
            Do not include the <html>, <head>, or <body> tags in the HTML response.
            The CSS should be complete and not use any external libraries.
            The JavaScript should be vanilla JS and handle any interactivity.`,
            config: {
                systemInstruction: "You are an expert web developer specializing in creating modern, visually appealing, and responsive single-page applications. Your goal is to generate clean, high-quality, and self-contained HTML, CSS, and JavaScript code based on user prompts.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        html: {
                            type: Type.STRING,
                            description: "The complete HTML body content for the website.",
                        },
                        css: {
                            type: Type.STRING,
                            description: "All necessary CSS styles for the website.",
                        },
                        js: {
                            type: Type.STRING,
                            description: "Any JavaScript needed for interactivity. Can be an empty string if not needed.",
                        },
                    },
                    required: ["html", "css", "js"],
                },
            },
        });

        const jsonText = response.text.trim();
        res.setHeader('Content-Type', 'application/json');
        res.send(jsonText);

    } catch (error) {
        console.error("Error in /api/generate-website:", error);
        res.status(500).json({ error: 'Failed to generate website from Gemini API.' });
    }
});


app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
