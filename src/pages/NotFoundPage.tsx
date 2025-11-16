// src/pages/NotFoundPage.tsx

// Імпортуємо React для створення функціонального компонента
// @ts-ignore
import React from 'react';
// Імпортуємо компонент Link з react-router-dom для навігації між сторінками
import { Link } from 'react-router-dom';

// Створюємо компонент сторінки 404 (Not Found)
const NotFoundPage = () => {
    // Повертаємо JSX-розмітку компонента
    return (
        // Головний контейнер сторінки. Вбудовані стилі використовуються для центрування вмісту
        <div className="container" style={{ textAlign: 'center', paddingTop: '5rem' }}>
            {/* Виводимо код помилки та її опис */}
            <h1>404 - Сторінку не знайдено</h1>

            {/* Пояснювальне повідомлення для користувача */}
            <p>Схоже, ви загубилися. Давайте повернемося на головну.</p>

            {/* Кнопка-посилання для повернення на головну сторінку */}
            {/* Link to="/" забезпечує плавний перехід без перезавантаження сторінки */}
            <Link to="/" className="button primary">
                На головну
            </Link>
        </div>
    );
};

// Експортуємо компонент
export default NotFoundPage;