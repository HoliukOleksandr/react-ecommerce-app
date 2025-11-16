// src/store/useCartStore.ts

// Імпортуємо функцію 'create' із Zustand для створення сховища
import { create } from 'zustand';
// Імпортуємо middleware 'persist' для автоматичного збереження стану в localStorage
import { persist } from 'zustand/middleware';
// Імпортуємо TypeScript-тип для товару
import type { Product } from '../types';

// Описуємо інтерфейс 'CartState' — контракт для нашого сховища
interface CartState {
    cart: Product[]; // Масив товарів у кошику
    favorites: Product[]; // Масив товарів у списку "Улюблене"
    // Методи для зміни стану:
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    addToFavorites: (product: Product) => void;
    removeFromFavorites: (productId: number) => void;
}

// Створюємо сховище (store) за допомогою функції create<CartState>()
export const useCartStore = create<CartState>()(
    // Огортаємо визначення сховища у middleware 'persist'
    persist(
        // Функція, яка приймає 'set' (метод для оновлення стану) і повертає початковий стан та функції
        (set) => ({
            // Початковий стан
            cart: [],
            favorites: [],

            // Метод для додавання товару в кошик
            addToCart: (product) =>
                // Викликаємо set, щоб оновити стан. Приймаємо поточний стан (state)
                set((state) => ({
                    // Створюємо новий масив `cart` з усіма старими товарами та новим товаром
                    cart: [...state.cart, product]
                })),

            // Метод для видалення товару з кошика за ID
            removeFromCart: (productId) =>
                set((state) => ({
                    // Фільтруємо масив, залишаючи тільки ті товари, ID яких не збігається з видаленим
                    cart: state.cart.filter((p) => p.id !== productId),
                })),

            // Метод для додавання товару в улюблене
            addToFavorites: (product) =>
                set((state) => {
                    // --- Логіка запобігання дублікатам (вимога ЛР) ---
                    if (state.favorites.some((p) => p.id === product.id)) {
                        // Якщо товар вже є, повертаємо поточний стан без змін
                        return state;
                    }
                    // Якщо товару немає, додаємо його до масиву
                    return { favorites: [...state.favorites, product] };
                }),

            // Метод для видалення товару зі списку улюбленого за ID
            removeFromFavorites: (productId) =>
                set((state) => ({
                    // Фільтруємо масив улюбленого, залишаючи тільки ті товари, ID яких не збігається з видаленим
                    favorites: state.favorites.filter((p) => p.id !== productId),
                })),
        }),
        // Конфігурація для middleware 'persist'
        {
            // Назва ключа, під яким стан буде збережено в localStorage (вимога ЛР)
            name: 'ecommerce-storage',
        }
    )
);