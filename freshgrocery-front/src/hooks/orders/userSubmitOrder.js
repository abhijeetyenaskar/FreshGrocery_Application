import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useSubmitOrder = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderdetails) => {
      const response = await axios.post(
        `/api/app/protected/order/checkout`,
        orderdetails,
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
      toast.success(data);
      navigate("/user/orders");
    },
    onError: () => {
      toast.error("Failed to Place Order. Please try again.");
    },
  });
};
