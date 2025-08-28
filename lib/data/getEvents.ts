
import { Events } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface ParterResponse {
  success: boolean;
  eventsdata: Events[];
}



// Fetch main awards
const fetchEvents = async (): Promise<ParterResponse> => {
  const response = await fetch("/api/fetchEvents", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: window.location.origin, // Pass the origin from the browser
    },
    body: JSON.stringify({}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch events");
  }

  return data;
};


// Hook for fetching all awards
export const useEvents = () => {
  return useQuery<ParterResponse, Error>({
    queryKey: ["eventsdata"],
    queryFn: fetchEvents,
  });
};