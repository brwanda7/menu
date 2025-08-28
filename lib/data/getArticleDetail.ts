import { ArticleDetail } from "@/types/index";
import { useQuery } from "@tanstack/react-query";

interface AaResponse {
  success: boolean;
  articlesdetail: ArticleDetail;
}



// Fetch specific award details
const fetcharDetail = async ({ articleslag }: { articleslag: string }): Promise<AaResponse> => {
    console.log("Fetching award details for:", articleslag);
     const response = await fetch("/api/fetchArticleDetails", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         Origin: window.location.origin,
       },
       body: JSON.stringify({ articleslag }),
     });
   
     const data = await response.json();
   
   
     if (!response.ok) {
       console.error("Error fetching award details:", data);
       throw new Error(data.message || "Failed to fetch award details");
     }
   
     return data;
   };
   
   // Hook for fetching award details
   export const useArticleDetail = (articleslag: string) => {
     return useQuery<AaResponse, Error>({
       queryKey: ["articlesdetail", articleslag], // Pass awardslag to ensure caching per award
       queryFn: () => fetcharDetail({ articleslag }),
       enabled: !!articleslag, // Only run if awardslag is available
     });
   };