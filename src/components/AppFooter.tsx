// src/components/AppFooter.tsx

// Імпортуємо React для створення функціонального компонента
// @ts-ignore
import React from 'react';

// Створюємо функціональний компонент AppFooter
export const AppFooter = () => {
    // Повертаємо JSX-розмітку футера
    return (
        // Тег <footer> з класом для загального стилю (наприклад, фону та тіні)
        <footer className="app-footer">
            {/* Головний текст, що вказує на виконання проекту */}
            <p>Проект виконано командою студентів групи 343-5:</p>

            {/* Контейнер для списку студентів */}
            <div>
                {/* Перший студент: Емілі Кирилова */}
                <span>
                    {/* Виводимо ім'я та прізвище */}
                    <strong>Емілі Кирилова</strong> -{' '}
                    {/* Посилання на профіль GitHub. target="_blank" відкриває посилання в новій вкладці.
                        rel="noopener noreferrer" - важливий атрибут безпеки. */}
                    <a href="https://github.com/your-github-profile" target="_blank" rel="noopener noreferrer">
                        GitHub Profile
                    </a>
                </span>

                {/* Роздільник між іменами студентів */}
                <span style={{ margin: '0 1rem' }}>|</span>

                {/* Другий студент: Олександр Голюк */}
                <span>
                    <strong>Олександр Голюк</strong> -{' '}
                    <a href="https://github.com/your-teammate-github-profile" target="_blank" rel="noopener noreferrer">
                        GitHub Profile
                    </a>
                </span>
            </div>
        </footer>
    );
};

// Примітка: Цей компонент виконує вимогу лабораторної роботи №9-10
// щодо відображення списку студентів з team у футері.