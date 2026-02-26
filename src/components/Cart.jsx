import React from "react";

const Cart = ({ cart, toggleCart, removeCart }) => {
    return (
        <div className="cart-overlay" onClick={toggleCart}>
            <div className="cart-container" onClick={(e) => e.stopPropagation()}>
                <button onClick={toggleCart}>Закрыть</button>
                <h2>Корзина</h2>
                {cart.length === 0 ? (
                    <p>Корзина пуста</p>
                ) : (
                    <ul>
                        {cart.map((product) => (
                            <li key={product.id}>
                                <h3>{product.name}</h3>
                                <p>Цена: {product.price}</p>
                                <button onClick={() => removeCart(product.id)}>Удалить из корзины</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Cart;
