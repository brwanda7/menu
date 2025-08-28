// hooks/useBlogs.ts
import { useQuery } from '@tanstack/react-query';
import { ArticleTag as ArticleData } from '@/types/index'



interface ArticleResponse {
  success: boolean;
  articlesdata: ArticleData[];
}

const fetchArticles = async (): Promise<ArticleResponse> => {
  const response = await fetch('/api/fetchArticles', {
    method: 'POST', // Changed to POST
    headers: {
      'Content-Type': 'application/json', // Added Content-Type header
      Origin: window.location.origin, // Pass the origin from the browser
    },
    body: JSON.stringify({}), // Send an empty body, update if necessary
  });

  const data = await response.json();

  if (!response.ok) {
    // Throw an error containing the backend's message if available
    const errorMessage = data.message || 'Failed to fetch Articles';
    throw new Error(errorMessage);
  }

  return data;
};

export const useArticles = () => {
  return useQuery<ArticleResponse, Error>({
    queryKey: ['articlesdata'],
    queryFn: fetchArticles,
  });
};
