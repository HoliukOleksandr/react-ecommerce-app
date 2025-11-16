// src/components/ProductCard.tsx

// Імпортуємо основну бібліотеку React
import React from 'react';
// Імпортуємо компонент Link з react-router-dom для створення посилань у SPA
import { Link } from 'react-router-dom';
// Імпортуємо TypeScript-тип (інтерфейс) для товару
import type { Product } from '../types';
// Імпортуємо кастомний хук для доступу до функцій кошика та улюбленого (зі Zustand)
import { useCartStore } from '../store/useCartStore';

// Описуємо "пропси" (властивості), які цей компонент очікує отримати
interface ProductCardProps {
    product: Product; // Повний об'єкт товару, який потрібно відобразити
}

// Створюємо функціональний React-компонент ProductCard
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    // Отримуємо функції для додавання товару в кошик та улюблене зі store
    const { addToCart, addToFavorites } = useCartStore();

    // Повертаємо JSX-розмітку картки товару
    return (
        // Обгортаємо всю картку в компонент Link
        // Це дозволяє кліку на будь-яку частину картки перевести користувача на сторінку деталей
        <Link
            // Динамічний маршрут: '/products/' + унікальний ID товару (вимога динамічного роутингу)
            to={`/products/${product.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
        >
            <div className="product-card">
                {/* Зображення товару (беремо перше з масиву) */}
                <img src={product.images[0]} alt={product.title} />

                <div className="product-card-content">
                    {/* Назва товару */}
                    <h3>{product.title}</h3>
                    {/* Ціна товару */}
                    <p>{product.price} ₴</p>

                    <div className="product-card-actions">
                        {/* Кнопка "В кошик" */}
                        <button
                            // e.preventDefault() запобігає "спливанню" події кліку до тегу Link.
                            // Без цього клік по кнопці також перевів би на сторінку деталей.
                            onClick={(e) => { e.preventDefault(); addToCart(product); }}
                            className="button primary"
                        >
                            В кошик
                        </button>

                        {/* Кнопка "В улюблене" */}
                        <button
                            onClick={(e) => { e.preventDefault(); addToFavorites(product); }}
                            className="button secondary"
                        >
                            В улюблене
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};