import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

const useSubmitSellerProduct = () => {
  return useMutation({
    mutationFn: async (product) => {
      const response = await axios.post(
        `/api/app/protected/product/add-product`,
        product,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data);
    },
    onError: () => {
      toast.error("Product upload failed!!");
    },
  });
};

export default useSubmitSellerProduct;
