// // import { createContext, useContext, useState } from "react";

// // const CartContext = createContext();

// // export const CartProvider = ({ children }) => {
// //   const [items, setItems] = useState([]);

// //   const addToCart = (item) => {
// //     setItems((prev) => [...prev, item]);
// //   };

// //   const updateItem = (id, field, value) => {
// //     setItems((prev) =>
// //       prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
// //     );
// //   };

// //   const deleteItem = (id) => {
// //     setItems((prev) => prev.filter((item) => item.id !== id));
// //   };

// //   return (
// //     <CartContext.Provider value={{ items, addToCart, updateItem, deleteItem }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // export const useCart = () => useContext(CartContext);


// // context/CartContext.jsx
// import { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export const useCartContext = () => useContext(CartContext);

// export const CartProvider = ({ children }) => {
//   const [items, setItems] = useState([]);

//   const addToCart = (product) => {
//     // تحقق إذا المنتج بنفس اللون والمقاس موجود
//     setItems(prev => {
//       const existingIndex = prev.findIndex(
//         item => item.id === product.id &&
//                 item.color === product.color &&
//                 item.size === product.size
//       );

//       if (existingIndex !== -1) {
//         const newItems = [...prev];
//         newItems[existingIndex].quantity += product.quantity;
//         return newItems;
//       }

//       return [...prev, product];
//     });
//   };

//   const updateItem = (id, field, value) => {
//     setItems(prev =>
//       prev.map(item => item.id === id ? { ...item, [field]: value } : item)
//     );
//   };

//   const deleteItem = (id) => {
//     setItems(prev => prev.filter(item => item.id !== id));
//   };

//   return (
//     <CartContext.Provider value={{ items, addToCart, updateItem, deleteItem }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// context/CartContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

const CART_STORAGE_KEY = "og-sports-cart";

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const useCartContext = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCartFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore quota / private mode */
    }
  }, [items]);

  const addToCart = (product) => {
    // تحقق إذا المنتج بنفس اللون والمقاس موجود
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.id === product.id &&
                item.color === product.color &&
                item.size === product.size
      );

      if (existingIndex !== -1) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += product.quantity;
        return newItems;
      }

      return [...prev, product];
    });
  };

  const updateItem = (id, field, value) => {
    setItems(prev =>
      prev.map(item => item.id === id ? { ...item, [field]: value } : item)
    );
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ items, addToCart, updateItem, deleteItem }}>
      {children}
    </CartContext.Provider>
  );
};