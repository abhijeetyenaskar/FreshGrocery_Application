import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useSubmitReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (review) => {
      const response = await axios.post(
        `/api/app/protected/product/add-rating`,
        review,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Thank you for your valuable review!");
      queryClient.invalidateQueries({
        queryKey: ["reviews", data],
        exact: true,
      });
    },
    onError: () => {
      toast.error("Failed to submit review. Please try again.");
    },
  });
};
