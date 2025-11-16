// src/pages/CartPage.tsx

// Імпортуємо React для створення функціонального компонента
// @ts-ignore
import React from 'react';
// Імпортуємо кастомний хук для доступу до глобального стану кошика (зі Zustand)
import { useCartStore } from '../store/useCartStore';

// Створюємо компонент сторінки "Кошик"
const CartPage = () => {
    // Отримуємо масив товарів у кошику (cart) та функцію для видалення товару (removeFromCart) зі store
    const { cart, removeFromCart } = useCartStore();

    // Обчислюємо загальну суму товарів у кошику.
    // Використовуємо метод `reduce`, який додає ціну кожного товару до акумулятора (acc).
    const total = cart.reduce((acc, product) => acc + product.price, 0);

    // Повертаємо JSX-розмітку компонента
    return (
        // Головний контейнер сторінки
        <div className="container">
            <h2>Ваш кошик</h2>

            {/* Умовний рендеринг: перевіряємо, чи є товари в кошику */}
            {cart.length > 0 ? (
                // Якщо кошик не порожній, відображаємо його вміст
                <div>
                    {/* "Проходимося" по масиву `cart` і відображаємо кожен товар */}
                    {cart.map(product => (
                        // Контейнер для одного товару в списку
                        <div key={product.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                            {/* Зображення товару */}
                            <img src={product.images[0]} alt={product.title} style={{ width: '80px', height: '80px', marginRight: '1rem' }} />

                            {/* Інформація про товар (назва та ціна) */}
                            <div style={{ flexGrow: 1 }}>
                                <h4>{product.title}</h4>
                                <p>{product.price} ₴</p>
                            </div>

                            {/* Кнопка "Видалити" */}
                            {/* При кліку викликаємо removeFromCart, передаючи ID товару */}
                            <button onClick={() => removeFromCart(product.id)} className="button danger">
                                Видалити
                            </button>
                        </div>
                    ))}

                    {/* Виведення загальної суми */}
                    <h3 style={{ textAlign: 'right', marginTop: '2rem' }}>Загальна сума: {total} ₴</h3>
                </div>
            ) : (
                // Якщо кошик порожній, відображаємо повідомлення
                <p>Ваш кошик порожній.</p>
            )}
        </div>
    );
};

// Експортуємо компонент
export default CartPage;