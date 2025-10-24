const BASE_URL = 'https://opentdb.com/api.php';

export const fetchQuestions = async (amount = 10, category = '', difficulty = '') => {
  try {
    let url = `${BASE_URL}?amount=${amount}`;
    if (category) url += `&category=${category}`;
    if (difficulty) url += `&difficulty=${difficulty}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.response_code === 0) {
      return data.results;
    } else {
      throw new Error('Failed to fetch questions');
    }
  } catch (error) {
    console.error('Error fetching trivia questions:', error);
    throw error;
  }
};

// Fetch available categories
export const fetchCategories = async () => {
  try {
    const response = await fetch('https://opentdb.com/api_category.php');
    const data = await response.json();
    return data.trivia_categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// Helper function to decode HTML entities in the questions and answers
export const decodeHTML = (html) => {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
};