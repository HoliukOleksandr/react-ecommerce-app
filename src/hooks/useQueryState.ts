// src/hooks/useQueryState.ts

// Імпортуємо хук useSearchParams з react-router-dom для читання та зміни параметрів URL
import { useSearchParams } from 'react-router-dom';
// Імпортуємо хук useCallback з React для мемоізації функції (запобігання її зайвому перевизначенню)
import { useCallback } from 'react';

// Визначаємо кастомний хук useQueryState. Він працює як useState, але зберігає дані у рядку запиту URL.
// Приймає ключ (key) параметра URL (наприклад, 'title' або 'price_min') та значення за замовчуванням.
export const useQueryState = (key: string, defaultValue: string) => {
    // Отримуємо поточні параметри URL та функцію для їх оновлення
    const [searchParams, setSearchParams] = useSearchParams();

    // Визначаємо поточне значення:
    // Беремо значення з URL за ключем, або, якщо його там немає (??), використовуємо defaultValue.
    const value = searchParams.get(key) ?? defaultValue;

    // Функція для встановлення нового значення. Використовуємо useCallback, щоб оптимізувати її.
    const setValue = useCallback(
        (newValue: string) => {
            // Створюємо новий об'єкт URLSearchParams на основі поточних параметрів URL
            const newParams = new URLSearchParams(searchParams);

            // --- ЛОГІКА ОЧИЩЕННЯ URL ---
            // Якщо нове значення збігається зі значенням за замовчуванням АБО є порожнім,
            // ми видаляємо цей параметр з URL, щоб зробити його чистішим.
            if (newValue === defaultValue || !newValue) {
                newParams.delete(key);
            } else {
                // Якщо значення дійсне (не дефолтне і не порожнє), встановлюємо його в URL
                newParams.set(key, newValue);
            }
            // Оновлюємо URL-адресу, передаючи новий набір параметрів
            setSearchParams(newParams);
        },
        // Масив залежностей: функція setValue буде перевизначатися лише, якщо зміниться будь-яка з цих змінних
        [key, defaultValue, searchParams, setSearchParams]
    );

    // Хук повертає масив з поточним значенням та функцією для його оновлення,
    // як це робить стандартний хук useState. `as const` гарантує правильну типізацію.
    return [value, setValue] as const;
};