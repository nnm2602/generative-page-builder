/**
 * Page API Service
 * Handles communication with the page generation backend
 */

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://your-api-server.com/api';
const USER_ID = process.env.REACT_APP_USER_ID || 'demo-user';

/**
 * Generate a new page automatically
 */
export async function generatePage(params) {
  try {
    const response = await fetch(`${API_BASE_URL}/pages/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...params,
        userId: USER_ID,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error generating page:', error);
    throw error;
  }
}

/**
 * Save a page to Firestore
 */
export async function savePage(pageData) {
  try {
    const response = await fetch(`${API_BASE_URL}/pages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...pageData,
        userId: USER_ID,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving page:', error);
    throw error;
  }
}

/**
 * Delete a page
 */
export async function deletePage(pageId) {
  try {
    const response = await fetch(`${API_BASE_URL}/pages/${pageId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting page:', error);
    throw error;
  }
}
