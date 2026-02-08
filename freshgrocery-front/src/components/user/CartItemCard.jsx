import { Minus, Plus } from "lucide-react";

export default function CartItemCard({ item, product, onIncrement, onDecrement }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl shadow-sm p-3 mb-3">
      <div className="flex items-center gap-4">
        <img
          src={product?.images}
          alt={product?.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div>
          <h3 className="font-semibold text-gray-800">{product?.name}</h3>
          <p className="flex gap-2 text-sm text-gray-500">
            <span className="">
              <span className="text-green-600">Total :</span> ₹{product?.offerPrice?.toFixed(2)} × {item.quantity} = ₹{product?.offerPrice?.toFixed(2) * item.quantity}
            </span>
            <span>
              Tax : ₹{product?.offerPrice?.toFixed(2) * item.quantity * product?.tax / 100}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onDecrement}
          className="bg-gray-200 rounded-full p-2 hover:bg-gray-300 transition"
        >
          <Minus className="w-4 h-4 text-gray-700" />
        </button>
        <span className="w-5 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={onIncrement}
          className="bg-green-500 rounded-full p-2 hover:bg-green-600 transition text-white"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
