import CartItemCard from "./CartItemCard";

export default function SellerCartGroup({ sellerId, items, products, onIncrement, onDecrement }) {

  const sellerProducts = items.map((item) => {
    const product = products?.find((p) => p.productId === item.productId);
    return { item, product };
  });

  const subtotal = sellerProducts.reduce(
    (sum, { item, product }) => sum + product?.offerPrice * item.quantity,
    0
  );

  return (
    <div className="bg-green-50 rounded-2xl p-5 shadow-md mb-8">
      <h2 className="font-bold text-lg mb-4 text-green-800">
        Seller: SID{sellerId.substring(sellerId.length - 5).toUpperCase()}
      </h2>
      {sellerProducts.map(({ item, product }) => (
        <CartItemCard
          key={item.productId}
          item={item}
          product={product}
          onIncrement={() => onIncrement(product.productId, product.sellerId, 1)}
          onDecrement={() => onDecrement(product.productId, product.sellerId, 1)}
        />
      ))}
      <div className="flex justify-end mt-4 font-semibold text-gray-800">
        Subtotal: ₹{subtotal.toFixed(2)}
      </div>
    </div>
  );
}
