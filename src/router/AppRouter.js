import React, { useState } from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "../components/Home";
import Contact from "../components/Contacts";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

const AppRouter = () => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    const addToCart = (product) => {
        setCart((prevCart) => [...prevCart, product]);
    };

    const removeCart = (productId) => {
        setCart((prevCart) => prevCart.filter((product) => product.id !== productId));
    };

    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Главная</Link>
                <Link to="/manga">Товары</Link>
                <Link to="/contacts">Контакты</Link>
                <button onClick={toggleCart}>Корзина ({cart.length})</button>
            </nav>

            {isCartOpen && <Cart toggleCart={toggleCart} removeCart={removeCart} cart={cart} />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/manga" element={<ProductList addToCart={addToCart} />} />
                <Route path="/contacts" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;
