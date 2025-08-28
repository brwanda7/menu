
import { Magazines } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface ParterResponse {
  success: boolean;
  magazinedata: Magazines[];
}



// Fetch main awards
const fetchMagazine = async (): Promise<ParterResponse> => {
  const response = await fetch("/api/fetchMagazines", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: window.location.origin, // Pass the origin from the browser
    },
    body: JSON.stringify({}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch Magazines");
  }

  return data;
};


// Hook for fetching all awards
export const useMagazines = () => {
  return useQuery<ParterResponse, Error>({
    queryKey: ["magazinedata"],
    queryFn: fetchMagazine,
  });
};