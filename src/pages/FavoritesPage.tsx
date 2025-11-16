// src/pages/FavoritesPage.tsx

// Імпортуємо React для створення функціонального компонента
// @ts-ignore
import React from 'react';
// Імпортуємо кастомний хук для доступу до глобального стану кошика та улюбленого (зі Zustand)
import { useCartStore } from '../store/useCartStore';
// Імпортуємо компонент ProductCard для відображення кожного товару
import { ProductCard } from '../components/ProductCard';

// Створюємо компонент сторінки "Список улюбленого"
const FavoritesPage = () => {
    // Отримуємо масив товарів, які знаходяться у списку улюбленого (favorites), зі store
    const { favorites } = useCartStore();

    // Повертаємо JSX-розмітку компонента
    return (
        // Головний контейнер сторінки
        <div className="container">
            <h2>Список улюбленого</h2>

            {/* Умовний рендеринг: перевіряємо, чи є товари у списку улюбленого */}
            {favorites.length > 0 ? (
                // Якщо товари є, відображаємо їх у вигляді сітки
                <div className="products-grid">
                    {/* "Проходимося" по масиву `favorites` */}
                    {favorites.map(product => (
                        // Відображаємо кожен товар за допомогою компонента ProductCard
                        // ProductCard отримує повний об'єкт товару як пропс
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                // Якщо список улюбленого порожній, відображаємо повідомлення
                <p>Ваш список улюбленого порожній.</p>
            )}
        </div>
    );
};

// Експортуємо компонент
export default FavoritesPage;