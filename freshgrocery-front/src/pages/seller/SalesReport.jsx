import { motion } from "framer-motion";
import { Coins, PackageCheck, ShoppingBag, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import DateRangeFilter from "../../components/seller/DateRangeFilter";
import useSellerSalesReport from "../../hooks/seller/useSellerSalesReport";

export default function SalesReport() {

  const [dateRange, setDateRange] = useState({
    startDate: new Date().toUTCString(),
    endDate: new Date().toUTCString(),
  });

  const { data: salesReports, isLoading: salesReportLoading, refetch: salesReportRefetch } =
    useSellerSalesReport(dateRange);

  const COLORS = ["#ff7b00", "#ff8800", "#ff9500", "#ffa200", "#ffaa00", "#ffb700", "#ffd000", "#ffdd00", "#ffea00", "#ffff3f", "#fae588", "#fcefb4"];

  const mydata = useMemo(() => {
    if (!salesReportLoading) {
      return salesReports.range.map(item => ({ month: item.month, revenue: item.report.totalRevenue, sales: item.report.totalSales, orders: item.report.totalOrders }));
    }
    return [];
  }, [salesReportLoading])

  return (
    <div className="">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-2"
      >
        <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl uppercase tracking-widest text-left mb-3 text-green-500 rounded-full animate-tracking-in-expand">
          Sales REports
        </motion.h1>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium shadow">
          Export Report
        </button>
      </motion.header>
      <DateRangeFilter dateRange={dateRange} changeDateRange={setDateRange} />

      <section
        className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3"
      >
        <div className="bg-white  dark:bg-gray-950 text-green-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><ShoppingBag size={18} /> Total Sales</h3>
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-green-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> ₹ {salesReports?.totalSalesReport.totalSales}</motion.span>}</p>
        </div>

        <div className="bg-white  dark:bg-gray-950 text-amber-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><Wallet size={18} /> Total Revenue</h3>
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-gray-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> ₹ {salesReports?.totalSalesReport.totalRevenue}</motion.span>}</p>
        </div>

        <div className="bg-white  dark:bg-gray-950 text-rose-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><PackageCheck size={18} /> Total Orders</h3>
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-green-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> {salesReports?.totalSalesReport.totalOrders} Qty</motion.span>}</p>
        </div>

      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3">
        <div className="bg-white  dark:bg-gray-950 text-gray-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><Wallet size={18}/> Total Unit Sold</h3>
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-gray-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> {salesReports?.totalSalesReport.totalQuantitySold} Qty</motion.span>}</p>
        </div>
        <div className="bg-white  dark:bg-gray-950 text-indigo-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><Coins size={18}/> Total Tax</h3>
          
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-green-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> ₹ {salesReports?.totalSalesReport.taxAmount}</motion.span>}</p>
        </div>
        <div className="bg-white  dark:bg-gray-950 text-teal-400 border-2 border-green-200 dark:border-gray-800 rounded-xl p-5 shadow">
          <h3 className="text-sm md:text-lg tracking-widest uppercase  flex items-center gap-2"><Coins size={18}/> Total Amount</h3>
          
          <p className="text-2xl mt-2 flex justify-center items-center">{salesReportLoading ? <span className="block w-8 h-8 border-b border-gray-100 z-50 rounded-full animate-spin"></span> : <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}> ₹ {salesReports?.totalSalesReport.totalAmount}</motion.span>}</p>
        </div>

      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        <section className="bg-white  dark:bg-gray-950 backdrop-blur-md rounded-xl text-[9px] sm:text-xs shadow p-6 border-2 border-amber-500 mb-3">

          <h2 className="text-sm sm:text-lg md:text-xl border-amber-200 text-amber-800 mb-4 border py-2 text-center rounded-lg bg-amber-50 dark:bg-amber-400">Monthly Revenue Overview</h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="h-56 sm:h-60 md:h-72 lg:h-80 w-full relative"
          >
            {salesReportLoading ? <span className="block absolute bottom-5 left-[50%] translate-x-[-50%] w-8 h-8 border-b border-amber-200 z-50 rounded-full animate-spin"></span> :
              mydata.map(i => i.revenue).reduce((a, b) => a + b, 0) > 0 ?
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mydata}
                      dataKey="revenue"
                      nameKey="month"
                      cx="50%"
                      cy="50%"
                      outerRadius="70%"
                      label={({ month, percent }) => percent > 0 ?
                        `${month} : ${(percent * 100).toFixed(0)}%` : ""
                      }
                      labelLine={false}
                      animationBegin={100}
                      animationDuration={1500}
                    >
                      {mydata.map((_, index) => (
                        <Cell key={index} fill={COLORS[index + 1]} />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        borderRadius: "10px",
                        border: "1px solid #e5e7eb",
                      }}
                      formatter={(value) => [`$${value}`, "Revenue"]}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer> : <div className="flex flex-col justify-center items-center border text-xs h-full bg-amber-400/5 rounded-lg border-amber-400 text-gray-300">
                  <h3 className="text-sm sm:text-lg md:text-xl text-amber-400">No Monthly Revenue Found</h3>
                  <p>Select range doesn't have Monthly Revenue</p>
                </div>
            }
          </motion.div>
        </section>
        <section className="bg-white  dark:bg-gray-950 backdrop-blur-md rounded-xl text-[8px] sm:text-xs shadow p-6 border-2 border-green-500 mb-3">

          <h2 className="text-sm sm:text-lg md:text-xl border-green-200 text-green-800 mb-4 border py-2 text-center rounded-lg bg-green-50 dark:bg-green-400">Monthly Sales Overview</h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="h-56 sm:h-60 md:h-72 lg:h-80"
          >
            {salesReportLoading ? <span className="block absolute bottom-5 left-[50%] translate-x-[-50%] w-8 h-8 border-b border-amber-200 z-50 rounded-full animate-spin"></span> :
              mydata.map(i => i.sales).reduce((a, b) => a + b, 0) > 0 ?
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mydata}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sales" fill="#16a34a" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer> : <div className="flex flex-col justify-center items-center border text-xs h-full bg-green-400/5 rounded-lg border-green-400 text-gray-300">
                  <h3 className="text-sm sm:text-lg md:text-xl text-green-400">No Monthly Sales Found</h3>
                  <p>Select range doesn't have Monthly Sales</p>
                </div>
            }

          </motion.div>
        </section>

        <section className="col-span-1 md:col-span-2 bg-white  dark:bg-gray-950 backdrop-blur-md rounded-xl text-xs shadow p-6 border-2 border-rose-500 mb-8">
          <h2 className="text-sm sm:text-lg md:text-xl border-rose-200 text-rose-950 mb-4 border py-2 text-center rounded-lg bg-rose-50 dark:bg-rose-400">Orders Trend</h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="h-56 sm:h-60 md:h-72 lg:h-80"
          >
            {salesReportLoading ? <span className="block absolute bottom-5 left-[50%] translate-x-[-50%] w-8 h-8 border-b border-rose-200 z-50 rounded-full animate-spin"></span> :
              mydata.map(i => i.orders).reduce((a, b) => a + b, 0) > 0 ?
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mydata}>
                    <CartesianGrid strokeDasharray="2 2" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="bump" dataKey="orders" stroke="#f00" strokeWidth={1} dot={{ r: 2 }} />
                  </LineChart>
                </ResponsiveContainer> : <div className="flex flex-col justify-center items-center border text-xs h-full bg-rose-400/5 rounded-lg border-rose-400 text-gray-300">
                  <h3 className="text-sm sm:text-lg md:text-xl text-rose-400">No Monthly Orders Found</h3>
                  <p>Select range doesn't have Monthly Orders</p>
                </div>
            }


          </motion.div>
        </section>
      </div>


      <footer className="text-center mt-10 text-gray-600 text-sm">
        © {new Date().getFullYear()} FreshGrocery Seller Portal | Sales Analytics
      </footer>
    </div >
  );
}
