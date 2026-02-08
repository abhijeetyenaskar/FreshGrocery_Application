export const SELLER_ORDER_STATUSES = [
    "CONFIRMED",
    "REJECTED",
    "PROCESSING",
    "READY_TO_SHIP",
    "SHIPPED",
    "RETURNED"
];
export const PAYMENT_STATUSES = [
    "PAID",
    "PENDING",
    "FAILED",
    "REFUNDED",
];

export const formatStatus = (status) => {
    return status.split("_").join(" ");
}

export const STATUS_COLORS = {
    PENDING: "text-yellow-600 dark:text-yellow-400",
    CONFIRMED: "text-blue-600 dark:text-blue-400",
    REJECTED: "text-rose-600 dark:text-rose-400",
    PROCESSING: "text-orange-600 dark:text-orange-400",
    READY_TO_SHIP: "text-indigo-600 dark:text-indigo-400",
    SHIPPED: "text-gray-700 dark:text-gray-300",
    DELIVERED: "text-green-600 dark:text-green-400",
    CANCELLED: "text-red-700 dark:text-red-400",
    RETURN_REQUESTED: "text-purple-600 dark:text-purple-400",
    RETURNED: "text-teal-700 dark:text-teal-300",
};

export const PAYMENT_STATUS_COLORS = {
    PENDING: "text-yellow-600 dark:text-yellow-400",
    SUCCESS: "text-green-600 dark:text-green-400",
    FAILED: "text-rose-600 dark:text-rose-400",
    REFUNDED: "text-blue-600 dark:text-blue-400",
    CANCELLED: "text-red-600 dark:text-red-400",
};


