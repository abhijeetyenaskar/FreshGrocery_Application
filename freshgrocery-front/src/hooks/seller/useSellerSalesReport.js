import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useSellerSalesReport = ({ startDate, endDate }) => {
  return useQuery({
    queryKey: ["seller-report", startDate, endDate],
    enabled: !!startDate && !!endDate,
    queryFn: async () => {
      const formData = new FormData();
      formData.append("start", new Date(startDate).toISOString());
      formData.append("end", new Date(endDate).toISOString());

      const res = await axios.post(
        `/api/app/protected/order/seller-report`,
        formData,
        { withCredentials: true }
      );

      const totalSalesReport = res.data
        .map((item) => item.report)
        .reduce(
          (acc, curr) => {
            acc.taxAmount += curr.taxAmount ?? 0;
            acc.totalAmount += curr.totalAmount ?? 0;
            acc.totalOrders += curr.totalOrders ?? 0;
            acc.totalQuantitySold += curr.totalQuantitySold ?? 0;
            acc.totalRevenue += curr.totalRevenue ?? 0;
            acc.totalSales += curr.totalSales ?? 0;

            return acc;
          },
          {
            taxAmount: 0,
            totalAmount: 0,
            totalOrders: 0,
            totalQuantitySold: 0,
            totalRevenue: 0,
            totalSales: 0,
          }
        );

      const salesReportDateRange = {
        range: res.data,
        totalSalesReport: totalSalesReport,
      };

      return salesReportDateRange;
    },
    refetchOnWindowFocus: false, 
    refetchOnMount: false, 
    refetchOnReconnect: false,
  });
};

export default useSellerSalesReport;
