import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

export function useApplicationSse(role) {
  const queryClient = useQueryClient();

  const publicRef = useRef(null);
  const userRef = useRef(null);
  const sellerRef = useRef(null);
  const reconnectTimers = useRef({
    public: null,
    user: null,
    seller: null,
  });
  const connectPublic = () => {
    if (publicRef.current) return;

    const es = new EventSource(`/api/public/sse/guest`);
    publicRef.current = es;

    let opened = false;

    es.onopen = () => {
      opened = true;
    };

    es.addEventListener("PRODUCT_ADDED", (e) => {
      const uploaded = JSON.parse(e.data);

      queryClient.setQueryData(["products"], (oldProducts = []) => {
        const sellerIndex = oldProducts.findIndex(
          (s) => s.sellerId === uploaded.sellerId
        );

        if (sellerIndex !== -1) {
          const seller = oldProducts[sellerIndex];
          if (seller.products.some((p) => p.productId === uploaded.productId)) {
            return oldProducts;
          }

          const updatedSeller = {
            ...seller,
            products: [...seller.products, uploaded],
          };

          const copy = [...oldProducts];
          copy[sellerIndex] = updatedSeller;
          return copy;
        }

        return [
          ...oldProducts,
          {
            sellerId: uploaded.sellerId,
            sellerName: uploaded.sellerName,
            products: [uploaded],
          },
        ];
      });

      toast.success("New product available");
    });

    es.addEventListener("PRODUCT_REMOVED", (e) => {
      const removedProductId = JSON.parse(e.data);
      if (!removedProductId) return;

      queryClient.setQueryData(["products"], (oldData = []) => {
        return oldData
          .map((seller) => ({
            ...seller,
            products: seller.products.filter(
              (p) => p.productId !== removedProductId
            ),
          }))
          .filter((seller) => seller.products.length > 0);
      });
      toast.success("Changes Occurred! Please check it out.");
    });

    es.addEventListener("PRODUCT_UPDATE", (e) => {
      const updated = JSON.parse(e.data);
      if (!updated?.productId) return;

      const { productId, sellerId, name, price, offerPrice, stockCount } =
        updated;

      queryClient.setQueryData(["products"], (oldData = []) => {
        if (!Array.isArray(oldData)) return oldData;

        return oldData.map((seller) =>
          seller.sellerId !== sellerId
            ? seller
            : {
                ...seller,
                products: Array.isArray(seller.products)
                  ? seller.products.map((product) =>
                      product.productId === productId
                        ? { ...product, price, offerPrice, stockCount }
                        : product
                    )
                  : seller.products,
              }
        );
      });

      toast.success(`${name} product Changed.`);
    });

    es.onerror = () => {
      if (!opened) return; // ignore handshake noise
      es.close();
      publicRef.current = null;
      reconnectTimers.current.public = setTimeout(connectPublic, 3000);
      console.warn("PUBLIC SSE temporarily disconnected (auto-retrying)");
    };
    return es;
  };

  useEffect(() => {
    const es = connectPublic();
    return () => {
      es?.close();
      publicRef.current = null;
      clearTimeout(reconnectTimers.current?.public);
    };
  }, []);

  const connectUser = () => {
    if (role !== "USER") return;
    if (userRef.current) return;
    const es = new EventSource(`/api/app/sse/subscribe/user`, {
      withCredentials: true,
    });
    userRef.current = es;
    let opened = false;
    es.onopen = () => {
      opened = true;
    };

    es.addEventListener("ORDER_PLACED", (e) => {
      queryClient.invalidateQueries({ queryKey: ["orders"], exists: true });
      queryClient.invalidateQueries({
        queryKey: ["user-transactions"],
        exists: true,
      });
      toast.success(e.data);
      queryClient.setQueryData(["cart"], {});
    });

    es.addEventListener("ORDER_UPDATE", (e) => {
      const { sellerId, orderId, status, overallStatus } = JSON.parse(e.data);

      queryClient.setQueryData(["orders"], (orders = []) => {
        if (!Array.isArray(orders)) return orders;
        return orders.map((order) => {
          if (order.orderId !== orderId) return order;
          if (order.overallStatus === overallStatus) return order;
          return {
            ...order,
            overallStatus,
            sellerOrders: order.sellerOrders.map((selOrder) => {
              if (selOrder.sellerId !== sellerId) return selOrder;
              if (selOrder.status === status) return selOrder;
              return { ...selOrder, status };
            }),
          };
        });
      });

      toast.success(
        `Order#XXXX${orderId.substring(orderId.length - 6)} has been updated`
      );
    });

    es.addEventListener("TRANSACTION_UPDATE", (e) => {
      const { id, status } = JSON.parse(e.data);
      queryClient.setQueryData(["user-transactions"], (transactions = []) => {
        return transactions.map((trans) => {
          if (trans.id !== id) return trans;
          return { ...trans, status };
        });
      });
      toast.success(`TXN#${id.substring(id.length - 5)} is ${status}`);
    });

    es.addEventListener("COMPLETE", () => {
      es.close();
    });

    es.onerror = () => {
      if (!opened) return; // ignore handshake noise
      es.close();
      userRef.current = null;
      reconnectTimers.current.user = setTimeout(connectUser, 3000);
      console.warn("USER SSE temporarily disconnected (auto-retrying)");
    };
    return es;
  };

  useEffect(() => {
    const es = connectUser();
    return () => {
      es?.close();
      userRef.current = null;
      clearTimeout(reconnectTimers.current?.user);
    };
  }, [role]);

  const connectSeller = () => {
    if (role !== "SELLER") return;
    if (sellerRef.current) return;

    const es = new EventSource(`/api/app/sse/subscribe/seller`, {
      withCredentials: true,
    });
    sellerRef.current = es;

    let opened = false;

    es.onopen = () => {
      opened = true;
    };

    es.addEventListener("PRODUCT_ADDED", (e) => {
      const uploaded = JSON.parse(e.data);
      queryClient.setQueryData(["seller-products"], (oldProducts) => {
        if (!oldProducts) return [uploaded];
        const exists = oldProducts.some(
          (p) => p.productId === uploaded?.productId
        );
        if (exists) return oldProducts;
        return [uploaded, ...oldProducts];
      });
      toast.success("Product Added Successfully");
    });

    es.addEventListener("PRODUCT_REMOVED", (e) => {
      const removedProductId = JSON.parse(e.data);

      if (!removedProductId) return;

      queryClient.setQueryData(["seller-products"], (oldProducts = []) => {
        return oldProducts.filter(
          (product) => product.productId !== removedProductId
        );
      });

      toast.success("Product removed successfully");
    });

    es.addEventListener("ORDER_PLACED", (e) => {
      queryClient.invalidateQueries({
        queryKey: ["seller_orders"],
        exact: true,
      });
      queryClient.invalidateQueries({
        queryKey: ["seller-transactions"],
        exact: true,
      });
      toast.success(e.data);
    });

    es.addEventListener("ORDER_UPDATE", (e) => {
      const { orderId, sellerId, status } = JSON.parse(e.data);
      queryClient.setQueryData(["seller-orders"], (orders = []) => {
        return orders.map((order) => {
          if (order.orderId !== orderId) return order;

          if (order.sellerOrders?.sellerId !== sellerId) return order;

          if (order.sellerOrders.status === status) return order;
          return {
            ...order,
            sellerOrders: {
              ...order.sellerOrders,
              status,
            },
          };
        });
      });
      toast.success(
        `Order#XXXX${orderId.substring(orderId.length - 6)} has been updated`
      );
    });

    es.addEventListener("ERROR", (e) => {
      toast.error(e.data);
    });

    es.addEventListener("TRANSACTION_UPDATE", (e) => {
      const { id, status } = JSON.parse(e.data);

      queryClient.setQueryData(["seller-transactions"], (transactions = []) => {
        return transactions.map((trans) => {
          if (trans.id !== id) return trans;
          return { ...trans, status };
        });
      });
      toast.success(`TXN#${id.substring(id.length - 5)} is ${status}`);
    });

    es.addEventListener("COMPLETE", () => {
      es.close();
    });

    es.onerror = () => {
      if (!opened) return; // ignore handshake noise
      es.close();
      sellerRef.current = null;
      reconnectTimers.current.seller = setTimeout(connectSeller, 3000);
      console.warn("SELLER SSE temporarily disconnected (auto-retrying)");
    };
    return es;
  };

  useEffect(() => {
    const es = connectSeller();
    return () => {
      es?.close();
      sellerRef.current = null;
      clearTimeout(reconnectTimers.current?.seller);
    };
  }, [role]);
}
