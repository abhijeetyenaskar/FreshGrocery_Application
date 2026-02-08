import { AlertTriangle, Bell, Bike, CheckCircle, Clock, RotateCcw, ShoppingCart, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { STATUS_COLORS } from "./SellerStatus";

export const NavLink = ({ to, label }) => (
    <Link
        to={to}
        className="relative rounded-xl text-gray-700 block dark:text-gray-300 font-medium hover:text-green-600 dark:hover:text-green-400 w-full transition group"
    >
        {label}
        <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-green-600 dark:bg-green-400 transition-all duration-300"></span>
    </Link>
);

export const MobileLink = ({ to, label }) => (
    <Link
        to={to}
        className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
    >
        {label}
    </Link>
);


export const getStatusBadge = (status) => {
    switch (status) {

        case "PENDING":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <Bell size={14} /> <span className="hidden md:inline-block">Pending</span>
                </span>
            );

        case "CONFIRMED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <ShoppingCart size={14} /> <span className="hidden md:inline-block">Confirmed</span>
                </span>
            );

        case "REJECTED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <ShoppingCart size={14} /> <span className="hidden md:inline-block">Rejected</span>
                </span>
            );

        case "PROCESSING":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <Clock size={14} /> <span className="hidden md:inline-block">Processing</span>
                </span>
            );

        case "SHIPPED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>

                    <Bike size={14} /> <span className="hidden md:inline-block">Shipped</span>
                </span>
            );

        case "READY_TO_SHIP":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <Bike size={14} /> Ready to <span className="hidden md:inline-block">Ship</span>
                </span>
            );

        case "DELIVERED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <CheckCircle size={14} /> <span className="hidden md:inline-block">Delivered</span>
                </span>
            );


        case "CANCELLED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <XCircle size={14} /> <span className="hidden md:inline-block">Cancelled</span>
                </span>
            );

        case "RETURNED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <RotateCcw size={14} /> <span className="hidden md:inline-block">Returned</span>
                </span>
            );

        case "RETURN_REQUESTED":
            return (
                <span className={`flex border justify-center items-center gap-1 px-2 py-1 rounded-full text-xs ${STATUS_COLORS[status]}`}>
                    <AlertTriangle size={14} /> <span className="hidden md:inline-block">Returned Requested</span>
                </span>
            );

        default:
            return (
                <span className="flex border items-center gap-1
          text-gray-700 bg-gray-100
          dark:text-gray-300 dark:bg-gray-800
          px-2 py-1 rounded-full text-xs">
                    {status}
                </span>
            );
    }
};
