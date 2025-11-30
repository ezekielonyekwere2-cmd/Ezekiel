import { ProjectIdea, GeneratedCode } from '../types';

// IMPORTANT: Replace this with the URL of your deployed backend service.
// For local development, this might be 'http://localhost:3001'.
const BACKEND_URL = 'https://YOUR_BACKEND_URL'; 

const callApi = async <T>(endpoint: string, body: object): Promise<T> => {
  try {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      // Try to get a meaningful error message from the backend's JSON response
      const errorData = await response.json().catch(() => ({ message: 'Failed to parse error response from backend.' }));
      throw new Error(`API request failed: ${response.status} ${response.statusText}. ${errorData.error || ''}`);
    }
    
    // The backend should return the JSON directly
    return await response.json();

  } catch (error) {
    console.error(`Error calling backend endpoint ${endpoint}:`, error);
    if (error instanceof Error) {
        // Re-throw with a more user-friendly message for the UI to catch
        throw new Error(`Could not connect to the AI service. Please check the backend connection. ${error.message}`);
    }
    throw new Error(`An unknown error occurred while communicating with the AI service.`);
  }
};

export const generateProjectIdeas = async (technology: string): Promise<ProjectIdea[]> => {
  return callApi<ProjectIdea[]>('/api/generate-ideas', { technology });
};

export const generateWebsite = async (prompt: string): Promise<GeneratedCode> => {
  return callApi<GeneratedCode>('/api/generate-website', { prompt });
};
