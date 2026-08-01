import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.tsx";
import Home from "./components/home.tsx"
import Products from "./components/Products.tsx";
import Cart from "./components/Cart.tsx";
import About from "./components/About.tsx";
import CategoryPage from "./components/CategoryPage.tsx";
import productItems from "./data/products.json";
import "./style.css";
import type { Product, CartItem } from "./types/types.ts";

export default function App() {

    const location = useLocation();
    const [cart, setCart] = useState<CartItem[]>([]);

    function addToCart(product: Product) {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { ...product, quantity: 1 }];
        });
    }

    function deleteFromCart(id: number) {
        setCart((prevCart) =>
            prevCart.flatMap((item) => {
                if (item.id !== id) return [item];

                if (item.quantity > 1) {
                    return [{ ...item, quantity: item.quantity - 1 }];
                }

                return [];
            })
        );
    }

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <>
            <Navbar cartCount={cartCount} />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/products" element={
                        <Products
                            items={productItems}
                            addToCart={addToCart} />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/category/:id"
                        element={
                            <CategoryPage
                                addToCart={addToCart}
                                cart={cart}
                                deleteFromCart={deleteFromCart} />} />
                </Routes>

                {location.pathname.toLocaleLowerCase() === "/products" && (
                    <Cart
                        items={cart}
                        deleteFromCart={deleteFromCart}
                    />
                )}

            </main>

        </>
    );
}
