
import { ParternData } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface ParterResponse {
  success: boolean;
  parternsdata: ParternData[];
}



// Fetch main awards
const fetchAds = async (): Promise<ParterResponse> => {
  const response = await fetch("/api/fetchParterns", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: window.location.origin, // Pass the origin from the browser
    },
    body: JSON.stringify({}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch Parterns");
  }

  return data;
};


// Hook for fetching all awards
export const usePArterns = () => {
  return useQuery<ParterResponse, Error>({
    queryKey: ["parternsdata"],
    queryFn: fetchAds,
  });
};