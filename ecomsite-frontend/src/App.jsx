import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from './NavBar';
import SearchBar from './SearchBar';
import Card from './Card';
import ShoppingCart from './ShoppingCart';
import ProductDetail from './ProductDetail';

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [inputText, setInputText] = useState("");

    useEffect(() => {
        fetch('http://localhost:5001/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Failed to fetch products:", err));
    }, []);

    const addToCart = (product) => setCart([...cart, product]);

    const removeFromCart = (id) => {
        const index = cart.findIndex(item => item.id === id);
        if (index !== -1) {
            const newCart = [...cart];
            newCart.splice(index, 1);
            setCart(newCart);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(inputText.toLowerCase())
    );

    return (
        <Router>
            <div className="bg-light min-vh-100">
                <NavBar cartCount={cart.length} />
                <div className="container mt-4">
                    <Routes>
                        {/* HOME PAGE */}
                        <Route path="/" element={
                            <>
                                <SearchBar inputText={inputText} setInputText={setInputText} />
                                <div className="row mt-4">
                                    {filteredProducts.map(item => (
                                        <div className="col-md-4 mb-4" key={item.id}>
                                            <Card product={item} onAdd={() => addToCart(item)} />
                                        </div>
                                    ))}
                                </div>
                            </>
                        } />

                        {/* PRODUCT DETAIL PAGE */}
                        <Route path="/product/:id" element={
                            <ProductDetail products={products} onAdd={addToCart} />
                        } />

                        {/* CART PAGE */}
                        <Route path="/cart" element={
                            <ShoppingCart cartItems={cart} onRemove={removeFromCart} />
                        } />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;