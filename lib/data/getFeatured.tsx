// hooks/useBlogs.ts
import { useQuery } from '@tanstack/react-query';
import { Article as Blog } from '@/types/index'



interface BlogResponse {
  success: boolean;
  articlesfetured: Blog[];
}

const fetchFetured = async (): Promise<BlogResponse> => {
  const response = await fetch('/api/fetchFeatured', {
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
    const errorMessage = data.message || 'Failed to fetch Featured Articles';
    throw new Error(errorMessage);
  }

  return data;
};

export const useFeatured = () => {
  return useQuery<BlogResponse, Error>({
    queryKey: ['articlesfetured'],
    queryFn: fetchFetured,
  });
};
