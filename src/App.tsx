// src/App.tsx

// Імпортуємо React
// @ts-ignore
import React from 'react';
// Імпортуємо компоненти Routes та Route з react-router-dom для налаштування маршрутизації
import { Routes, Route } from 'react-router-dom';

// Імпортуємо компоненти макета
import { AppHeader } from './components/AppHeader';
import { AppFooter } from './components/AppFooter';

// Імпортуємо компоненти сторінок
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage';
import ProductDetailPage from './pages/ProductDetailPage'; // <--- НОВИЙ ІМПОРТ

// Створюємо головний компонент застосунку
export const App = () => {
    return (
        <>
            {/* Хедер (верхня навігація) */}
            <AppHeader />

            {/* Головний контейнер для відображення вмісту сторінок */}
            <main>
                {/* Компонент Routes визначає, який компонент сторінки відображати на основі поточного URL */}
                <Routes>
                    {/* Маршрут: Головна сторінка (каталог товарів) */}
                    <Route path="/" element={<HomePage />} />

                    {/* Маршрут: Сторінка кошика */}
                    <Route path="/cart" element={<CartPage />} />

                    {/* Маршрут: Сторінка улюбленого */}
                    <Route path="/favorites" element={<FavoritesPage />} />

                    {/* Маршрут: Динамічна сторінка деталей товару */}
                    {/* :id - це динамічний параметр, який React використає для завантаження конкретного товару */}
                    <Route path="/products/:id" element={<ProductDetailPage />} />

                    {/* Маршрут 404: Відловлює всі інші, неіснуючі шляхи */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>

            {/* Футер (нижній колонтитул) */}
            <AppFooter />
        </>
    );
};