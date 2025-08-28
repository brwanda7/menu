import { EventDetail } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface AaResponse {
  success: boolean;
  eventdetail: EventDetail;
}



// Fetch specific award details
const fetchEventDetail = async ({ eventslag }: { eventslag: string }): Promise<AaResponse> => {
     const response = await fetch("/api/fetchEventDetails", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         Origin: window.location.origin,
       },
       body: JSON.stringify({ eventslag }),
     });
   
     const data = await response.json();
   
   
     if (!response.ok) {
       console.error("Error fetching award details:", data);
       throw new Error(data.message || "Failed to fetch award details");
     }
   
     return data;
   };
   
   // Hook for fetching award details
   export const useEventDetail = (eventslag: string) => {
     return useQuery<AaResponse, Error>({
       queryKey: ["eventdetail", eventslag], // Pass awardslag to ensure caching per award
       queryFn: () => fetchEventDetail({ eventslag }),
       enabled: !!eventslag, // Only run if awardslag is available
     });
   };