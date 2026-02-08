import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { useUpdateUserOrders } from "../../hooks/orders/useUpdateUserOrders";
import { formatStatus, SELLER_ORDER_STATUSES, STATUS_COLORS } from "../SellerStatus";


export default function SellerStatusDropdown({
    value, order
}) {

    const [open, setOpen] = useState(false);
    const [wait, setWait] = useState(false);
    const statusMutation = useUpdateUserOrders(setWait);

    const updateSellerOrdersHandler = async (sellerId, orderId, status) => {
        if (sellerId !== null && orderId !== null && status != null) {
            await statusMutation.mutateAsync({ sellerId, orderId, status })
        }
    }

    return (<>
        <div className="flex items-center gap-2 rounded-md p-1">
            <p
                className={`${STATUS_COLORS[value.status]} tracking-widest text-xs px-1`}
            >
                {formatStatus(value.status)}
            </p>{
                !["CANCELLED", "RETURNED", "REJECTED"].includes(value.status) &&
                <button
                    disabled={wait}
                    onClick={() => {
                        setOpen((v) => !v)
                    }}
                    className={`bg-green-400 rounded-lg gap-2 px-1 py-1.5  active:scale-[0.98]
                    ${wait ? "cursor-not-allowed" : "cursor-pointer"} ${STATUS_COLORS[value.status]}`}
                >
                    {wait ? <div className="border-b  border-green-500 rounded-full w-3 h-3 animate-spin"></div> :
                        <ArrowRight className="w-3 h-3 text-black" />
                    }
                </button>
            }

        </div>

        <div className={`absolute right-0 top-0 bottom-0 z-50  pb-10 pt-14 ${open ? "w-56 px-3" : "w-0  opacity-0"} transition-all duration-500 text-nowrap overflow-hidden shadow-lg bg-white dark:bg-gray-950 border-l-4  border-green-200 dark:border-gray-800`}>
            <h3 className="text-gray-900 dark:text-white px-2 dark:bg-green-500 tracking-widest uppercase  rounded-lg py-1">Order Status</h3>
            <button
                onClick={() => setOpen((v) => !v)}
                className={`absolute top-2 right-2 flex items-center gap-2 px-1.5 py-1.5 rounded-md border
          bg-white dark:bg-gray-900 text-green-400 active:scale-95
          border-gray-300 dark:border-gray-700
          hover:bg-gray-50 dark:hover:bg-gray-800`}
            >
                <X />
            </button>
            {SELLER_ORDER_STATUSES.map((status) => (
                <button
                    key={status}
                    onClick={() => {
                        setWait(true)
                        updateSellerOrdersHandler(value.sellerId, order.id, status)
                        setOpen(false);
                    }}
                    className={`block mt-1 w-full text-left px-3 py-2 text-sm
                hover:bg-gray-100 dark:hover:bg-gray-800
                ${STATUS_COLORS[status]}`}
                >
                    {formatStatus(status)}
                </button>
            ))}
        </div>
    </>
    );
}
