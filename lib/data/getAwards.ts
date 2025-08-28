
import { Awards } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface ParterResponse {
  success: boolean;
  awardsdata: Awards[];
}



// Fetch main awards
const fetchAwards = async (): Promise<ParterResponse> => {
  const response = await fetch("/api/awardData/fetchAward", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: window.location.origin, // Pass the origin from the browser
    },
    body: JSON.stringify({}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch Awards");
  }

  return data;
};


// Hook for fetching all awards
export const useAwards = () => {
  return useQuery<ParterResponse, Error>({
    queryKey: ["awardsdata"],
    queryFn: fetchAwards,
  });
};