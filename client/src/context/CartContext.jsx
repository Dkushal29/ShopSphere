import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

function localCart() {
  try {
    return JSON.parse(localStorage.getItem("shopsphere_cart")) || { items: [] };
  } catch {
    return { items: [] };
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(localCart());

  useEffect(() => {
    let isMounted = true;

    async function syncCart() {
      if (user) {
        try {
          const guest = localCart();
          const guestItems = (guest.items || []).filter((i) => i.product != null);

          if (guestItems.length > 0) {
            for (const item of guestItems) {
              const productId = item.product?._id ? item.product._id.toString() : item.product?.toString();
              if (productId && item.quantity > 0) {
                try {
                  await api.post("/cart/items", {
                    productId,
                    quantity: Number(item.quantity)
                  });
                } catch {
                  // Skip if item is out of stock or unavailable
                }
              }
            }
            localStorage.removeItem("shopsphere_cart");
          }

          const { data } = await api.get("/cart");
          if (isMounted) {
            setCart(data.cart);
          }
        } catch {
          if (isMounted) {
            setCart({ items: [], total: 0 });
          }
        }
      } else {
        if (isMounted) {
          setCart(localCart());
        }
      }
    }

    syncCart();

    return () => {
      isMounted = false;
    };
  }, [user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem("shopsphere_cart", JSON.stringify(cart));
    }
  }, [cart, user]);

  const addToCart = async (product, quantity = 1) => {
    if (user) {
      const { data } = await api.post("/cart/items", {
        productId: product._id,
        quantity: Number(quantity)
      });
      setCart(data.cart);
      return;
    }

    const items = [...(cart.items || [])];
    const targetId = product._id ? product._id.toString() : product.toString();
    const existing = items.find((item) => {
      const pId = item.product?._id ? item.product._id.toString() : item.product?.toString();
      return pId === targetId;
    });

    if (existing) {
      const maxStock = product.stock ?? 999;
      existing.quantity = Math.min(maxStock, existing.quantity + Number(quantity));
    } else {
      items.push({ product, quantity: Number(quantity), price: product.price });
    }

    setCart({
      ...cart,
      items,
      total: items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
    });
  };

  const updateQuantity = async (productId, quantity) => {
    const previousCart = cart;
    const optimisticItems = (cart.items || []).map((item) => {
      const pId = item.product?._id ? item.product._id.toString() : item.product?.toString();
      return pId === productId ? { ...item, quantity: Number(quantity) } : item;
    });

    setCart({
      ...cart,
      items: optimisticItems,
      total: optimisticItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
    });

    if (user) {
      try {
        const { data } = await api.put(`/cart/items/${productId}`, { quantity: Number(quantity) });
        setCart(data.cart);
      } catch (err) {
        setCart(previousCart);
        throw err;
      }
    }
  };

  const removeFromCart = async (productId) => {
    const previousCart = cart;
    const optimisticItems = (cart.items || []).filter((item) => {
      const pId = item.product?._id ? item.product._id.toString() : item.product?.toString();
      return pId !== productId;
    });

    setCart({
      ...cart,
      items: optimisticItems,
      total: optimisticItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
    });

    if (user) {
      try {
        const { data } = await api.delete(`/cart/items/${productId}`);
        setCart(data.cart);
      } catch (err) {
        setCart(previousCart);
        throw err;
      }
    }
  };

  const clearCart = async () => {
    if (user) {
      const { data } = await api.delete("/cart");
      setCart(data.cart);
    } else {
      setCart({ items: [], total: 0 });
    }
  };

  const count = useMemo(
    () => (cart.items || []).reduce((sum, item) => sum + (item.quantity || 0), 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
