// useFetchProductReviews.js
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useProductReview = (productId, option = {}) => {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: async ({ queryKey }) => {
      const [, productId] = queryKey;
      const res = await axios.get(`/api/public/product-ratings/${productId}`);
      return res.data;
    },
    enabled: option.enabled && !!productId, 
    refetchOnWindowFocus: false, 
    refetchOnMount: false, 
    refetchOnReconnect: false,
  });
};
