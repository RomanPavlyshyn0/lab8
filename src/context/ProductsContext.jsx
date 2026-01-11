import React, { createContext, useContext, useMemo, useState } from "react";

const ProductsContext = createContext(null);

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "MagSafe Power Bank",
    price: 59,
    category: "Power & charging",
    description:
      "Compact magnetic power bank with 20 000 mAh capacity and fast charging for phones and small laptops."
  },
  {
    id: 2,
    name: "USB-C Fast Charger 30W",
    price: 29,
    category: "Power & charging",
    description:
      "Small wall charger with USB-C PD 3.0, perfect for phones, tablets and lightweight notebooks."
  },
  {
    id: 3,
    name: "Wireless Earbuds Nano",
    price: 39,
    category: "Audio & headphones",
    description:
      "True wireless earbuds with passive noise isolation, clear microphone and 24 hours of battery life."
  },
  {
    id: 4,
    name: "Bluetooth Headphones X2",
    price: 89,
    category: "Audio & headphones",
    description:
      "On-ear Bluetooth headphones with comfy cushions, deep bass and multi-device pairing."
  },
  {
    id: 5,
    name: "USB-C Hub 6-in-1",
    price: 45,
    category: "Cables & hubs",
    description:
      "Aluminium USB-C hub that adds HDMI, USB-A, card reader and charging passthrough to your laptop."
  },
  {
    id: 6,
    name: "Laptop Stand Alloy",
    price: 34,
    category: "Desk setup",
    description:
      "Adjustable aluminium stand that lifts your laptop to eye level and improves cooling."
  },
  {
    id: 7,
    name: "Desk Mat XL",
    price: 24,
    category: "Desk setup",
    description:
      "Soft-touch extended desk mat for keyboard, mouse and laptop. Keeps your setup clean."
  },
  {
    id: 8,
    name: "Braided USB-C Cable",
    price: 12,
    category: "Cables & hubs",
    description:
      "Durable 1.5 m braided USB-C cable with support of fast charging and data transfer."
  }
];

export const ProductsProvider = ({ children }) => {
  const [products] = useState(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const value = useMemo(
    () => ({
      products,
      activeCategory,
      setActiveCategory,
      searchQuery,
      setSearchQuery
    }),
    [products, activeCategory, searchQuery]
  );

  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx) {
    throw new Error("useProducts must be used inside ProductsProvider");
  }
  return ctx;
};
