import { MainCategoryDetails } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface AaResponse {
  success: boolean;
  awardsdatacategory: MainCategoryDetails;
}



// Fetch specific award details
const fetchAwardCategory = async ({ awardslag, categoryslag }: { awardslag: string , categoryslag:string }): Promise<AaResponse> => {
     const response = await fetch("/api/awardData/fetchAwardCategory", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         Origin: window.location.origin,
       },
       body: JSON.stringify({  awardslag, categoryslag }),
     });
   
     const data = await response.json();
   
   
     if (!response.ok) {
       console.error("Error fetching award details:", data);
       throw new Error(data.message || "Failed to fetch award details");
     }
   
     return data;
   };
   
   // Hook for fetching award details
   export const useAwardCategory = (awardslag: string, categoryslag: string) => {
     return useQuery<AaResponse, Error>({
       queryKey: ["awardsdatacategory", awardslag ,categoryslag], // Pass awardslag to ensure caching per award
       queryFn: () => fetchAwardCategory({ awardslag, categoryslag }),
       enabled: !!awardslag && !!categoryslag, // Only run if awardslag is available
     });
   };