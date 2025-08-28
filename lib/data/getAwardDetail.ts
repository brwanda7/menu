import { Awards } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface AaResponse {
  success: boolean;
  awardsdatadetail: Awards;
}



// Fetch specific award details
const fetchAwardDetail = async ({ awardslag }: { awardslag: string  }): Promise<AaResponse> => {
     const response = await fetch("/api/awardData/fetchAwardDetail", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         Origin: window.location.origin,
       },
       body: JSON.stringify({  awardslag }),
     });
   
     const data = await response.json();
   
   
     if (!response.ok) {
       console.error("Error fetching award details:", data);
       throw new Error(data.message || "Failed to fetch award details");
     }
   
     return data;
   };
   
   // Hook for fetching award details
   export const useAwardDetail = (awardslag: string) => {
     return useQuery<AaResponse, Error>({
       queryKey: ["awardsdatadetail", awardslag], // Pass awardslag to ensure caching per award
       queryFn: () => fetchAwardDetail({ awardslag }),
       enabled: !!awardslag, // Only run if awardslag is available
     });
   };