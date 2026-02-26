import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfing";
import { collection, getDocs } from "firebase/firestore";

const ProductList = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "mangas"));
                const productsData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setProducts(productsData);
            } catch (error) {
                console.error("Ошибка на сервере :(", error);
            }
        };

        fetchProduct();
    }, []);

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const filtered = products.filter((product) =>
        (product.name || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="mangas">
            <h1>Список манги</h1>
            <input
                type="text"
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={handleSearchChange}
            />
            <ul>
                {filtered.map((product) => (
                    <li key={product.id}>
                        <img src={product.pictures}  />
                        <h2>{product.name}</h2>
                        <p>{product.description}</p>
                        <p>{product.price}</p>
                        <button onClick={() => addToCart(product)}>Добавить в корзину</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProductList;
