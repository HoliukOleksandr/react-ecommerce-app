// src/components/AppHeader.tsx

// Імпортуємо React для створення функціонального компонента
// @ts-ignore
import React from 'react';
// Імпортуємо NavLink з react-router-dom для навігаційних посилань, які можуть знати свій активний стан
import { NavLink } from 'react-router-dom';
// Імпортуємо кастомний хук для доступу до глобального стану кошика та улюбленого (з використанням Zustanda)
import { useCartStore } from '../store/useCartStore';

// Створюємо функціональний компонент AppHeader (верхній колонтитул)
export const AppHeader = () => {
    // Отримуємо доступ до стану кошика (cart) та улюбленого (favorites)
    // Це дозволяє нам відображати кількість елементів поруч із посиланнями.
    const { cart, favorites } = useCartStore();

    // Повертаємо JSX-розмітку компонента
    return (
        // Тег <header> з класом для загального стилю (фон, тінь)
        <header className="app-header">
            {/* Навігаційний тег <nav> для групування посилань */}
            <nav className="container">

                {/* Логотип/назва сайту. Це посилання завжди веде на головну сторінку ("/") */}
                <NavLink to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    EmiXander Store
                </NavLink>

                {/* Контейнер для основних навігаційних посилань */}
                <div style={{display: 'flex', gap: '1.5rem'}}>
                    {/* Посилання на головну сторінку */}
                    <NavLink to="/">Головна</NavLink>

                    {/* Посилання на сторінку "Улюблене" */}
                    <NavLink to="/favorites">
                        {/* Виводимо кількість елементів у списку улюбленого */}
                        Улюблене ({favorites.length})
                    </NavLink>

                    {/* Посилання на сторінку "Кошик" */}
                    <NavLink to="/cart">
                        {/* Виводимо кількість товарів у кошику */}
                        Кошик ({cart.length})
                    </NavLink>
                </div>
            </nav>
        </header>
    );
};