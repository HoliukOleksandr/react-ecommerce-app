// src/pages/HomePage.tsx

// Імпортуємо хуки з React для управління станом (useState), побічними ефектами (useEffect),
// мемоізації функцій (useCallback) та референсів (useRef)
// @ts-ignore
import React, { useState, useEffect, useCallback, useRef } from 'react';
// Імпортуємо функції для роботи з API (отримання товарів і категорій)
import { fetchProducts, fetchCategories } from '../api';
// Імпортуємо TypeScript-типи для товару та категорії
import type { Product, Category } from '../types';
// Імпортуємо компонент картки товару
import { ProductCard } from '../components/ProductCard';
// Імпортуємо наш кастомний хук для синхронізації стану з параметрами URL
import { useQueryState } from '../hooks/useQueryState';

// Встановлюємо константу для ліміту товарів на одній сторінці
const PAGE_LIMIT = 12;

// Створюємо головний компонент сторінки каталогу
const HomePage = () => {
    // --- Локальний стан ---
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // --- Стан, синхронізований з URL (Фільтри) ---
    // offset: поточний зсув (для пагінації), default '0'
    const [offset, setOffset] = useQueryState('offset', '0');
    // title: фільтр за назвою
    const [title, setTitle] = useQueryState('title', '');
    // priceMin/priceMax: фільтри за діапазоном ціни
    const [priceMin, setPriceMin] = useQueryState('price_min', '');
    const [priceMax, setPriceMax] = useQueryState('price_max', '');
    // categoryId: фільтр за категорією
    const [categoryId, setCategoryId] = useQueryState('categoryId', '');

    // Референс для відстеження, чи це перше завантаження компонента (допомагає уникнути зайвих запитів)
    const isInitialMount = useRef(true);

    // --- Ефект 1: Завантаження категорій ---
    useEffect(() => {
        // Виконується один раз при монтуванні компонента
        fetchCategories()
            .then(response => setCategories(response.data))
            .catch(() => console.error('Не вдалося завантажити категорії'));
    }, []);

    // ------------------------------------------
    // ФУНКЦІЯ КЛІЄНТСЬКОЇ ФІЛЬТРАЦІЇ
    // Ця функція застосовує фільтри ціни вже до отриманого масиву товарів (необхідно через особливості API)
    // ------------------------------------------
    const filterProductsClientSide = (products: Product[]): Product[] => {
        const min = Number(priceMin);
        const max = Number(priceMax);

        // Якщо поля ціни порожні або не є коректними числами, повертаємо весь масив
        if ((!priceMin && !priceMax) || isNaN(min) || isNaN(max)) {
            return products;
        }

        return products.filter(product => {
            // Перевірка: ціна товару більша або дорівнює мінімальній (якщо priceMin задано)
            const passesMin = priceMin ? product.price >= min : true;
            // Перевірка: ціна товару менша або дорівнює максимальній (якщо priceMax задано)
            const passesMax = priceMax ? product.price <= max : true;

            // Товар проходить фільтр, якщо він відповідає обом умовам
            return passesMin && passesMax;
        });
    };

    // --- Функція для запиту до API (мемоізована) ---
    // Ця функція не змінюється, якщо фільтри (title, priceMin, etc.) не змінюються
    const loadProducts = useCallback((currentOffset: number) => {
        setIsLoading(true);
        setError(null);

        const numericPriceMin = Number(priceMin);
        const numericPriceMax = Number(priceMax);

        // Збираємо параметри, які відправляються на сервер
        const params = {
            offset: currentOffset,
            limit: PAGE_LIMIT,
            title: title || undefined,
            // Передаємо параметри ціни в API (це первинний, менш надійний фільтр)
            price_min: (priceMin && !isNaN(numericPriceMin)) ? numericPriceMin : undefined,
            price_max: (priceMax && !isNaN(numericPriceMax)) ? numericPriceMax : undefined,
            categoryId: categoryId ? Number(categoryId) : undefined,
        };

        fetchProducts(params)
            .then(response => {
                // --- ЗАСТОСУВАННЯ КЛІЄНТСЬКОГО ФІЛЬТРА ---
                // Застосовуємо другий, надійний фільтр для коректного відображення діапазону цін
                const filteredProducts = filterProductsClientSide(response.data);
                setProducts(filteredProducts);
            })
            .catch((err) => {
                // Обробка помилок API
                if (err.response && err.response.status === 400) {
                    setError('Некоректний запит. Перевірте діапазон цін.');
                } else {
                    setError('Не вдалося завантажити товари. Спробуйте пізніше.');
                }
                setProducts([]);
            })
            .finally(() => setIsLoading(false));
    }, [title, priceMin, priceMax, categoryId]); // Залежності: фільтри, які визначають, коли потрібно перевизначити loadProducts

    // --- Ефект 2: Фільтрація та скидання пагінації ---
    // Виконується при зміні фільтрів (title, priceMin, etc.)
    useEffect(() => {
        // Пропускаємо перше завантаження, оскільки воно обробляється нижче
        if (isInitialMount.current) {
            isInitialMount.current = false;
            loadProducts(parseInt(offset, 10)); // Завантажуємо дані з поточним offset
            return;
        }

        // При зміні будь-якого фільтра скидаємо пагінацію в URL на 0
        setOffset('0');
        // Завантажуємо першу сторінку
        loadProducts(0);
    }, [title, priceMin, priceMax, categoryId]);

    // --- Ефект 3: Пагінація ---
    // Виконується, коли змінюється лише 'offset' (наприклад, кнопкою "Наступна")
    useEffect(() => {
        if (!isInitialMount.current) {
            loadProducts(parseInt(offset, 10));
        }
    }, [offset]); // Залежність: тільки зміна offset

    // Функція для керування змінами вводу
    const handleFilterChange = (setter: (value: string) => void, value: string) => {
        // Оновлюємо стан фільтра. Це автоматично запустить useEffect для фільтрації вище.
        setter(value);
    };

    // Обробник пагінації (Вперед)
    const handleNextPage = () => {
        setOffset(String(parseInt(offset, 10) + PAGE_LIMIT));
    };

    // Обробник пагінації (Назад)
    const handlePrevPage = () => {
        setOffset(String(Math.max(0, parseInt(offset, 10) - PAGE_LIMIT)));
    };

    // --- JSX-РОЗМІТКА ---
    return (
        <div className="container">
            {/* Блок з фільтрами (поля вводу) */}
            <div className="filters">
                <input
                    type="text"
                    placeholder="Назва товару..."
                    value={title}
                    onChange={(e) => handleFilterChange(setTitle, e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Ціна від"
                    value={priceMin}
                    onChange={(e) => handleFilterChange(setPriceMin, e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Ціна до"
                    value={priceMax}
                    onChange={(e) => handleFilterChange(setPriceMax, e.target.value)}
                />
                {/* Фільтр за категорією (випадаючий список) */}
                <select value={categoryId} onChange={(e) => handleFilterChange(setCategoryId, e.target.value)}>
                    <option value="">Всі категорії</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            {/* Індикатори стану (завантаження/помилка) */}
            {isLoading && <p>Завантаження товарів...</p>}
            {error && <p style={{ color: 'var(--danger-color)' }}>{error}</p>}

            {/* Відображення товарів та пагінації */}
            {!isLoading && !error && (
                <>
                    {products.length > 0 ? (
                        // Сітка товарів
                        <div className="products-grid">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        // Повідомлення про відсутність товарів
                        <p>Товарів за вашими критеріями не знайдено.</p>
                    )}

                    {/* Кнопки пагінації */}
                    <div className="pagination">
                        <button onClick={handlePrevPage} disabled={offset === '0'} className="button primary">
                            Попередня
                        </button>
                        <button onClick={handleNextPage} disabled={products.length < PAGE_LIMIT} className="button primary">
                            Наступна
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

// Експортуємо компонент
export default HomePage;