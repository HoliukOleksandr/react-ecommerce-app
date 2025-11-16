// src/pages/ProductDetailPage.tsx

// Імпортуємо хуки з React для керування станом (useState) та побічними ефектами (useEffect)
// @ts-ignore
import React, { useState, useEffect } from 'react';
// Імпортуємо хук useParams з react-router-dom, щоб отримати динамічний ID з URL
import { useParams } from 'react-router-dom';
// Імпортуємо функцію запиту товарів з API
import { fetchProducts } from '../api';
// Імпортуємо TypeScript-тип для товару
import type { Product } from '../types';
// Імпортуємо хук для доступу до функцій кошика та улюбленого
import { useCartStore } from '../store/useCartStore';

// Створюємо компонент сторінки деталей товару
const ProductDetailPage = () => {
    // Отримуємо динамічний параметр `id` товару з поточного URL
    const { id } = useParams<{ id: string }>();
    // Стан для зберігання об'єкта завантаженого товару
    const [product, setProduct] = useState<Product | null>(null);
    // Стан для індикатора завантаження
    const [isLoading, setIsLoading] = useState(true);
    // Стан для повідомлень про помилки
    const [error, setError] = useState<string | null>(null);

    // Отримуємо функції для додавання товару в кошик та улюблене
    const { addToCart, addToFavorites } = useCartStore();

    // Ефект, який виконується при зміні ID в URL (тобто, при завантаженні сторінки)
    useEffect(() => {
        // Перериваємо виконання, якщо ID відсутній
        if (!id) return;

        setIsLoading(true);
        setError(null);

        // --- ЛОГІКА ЗАПИТУ ---
        // Використовуємо функцію fetchProducts (запит списку), оскільки API не має прямого ендпоінту "/products/{id}"
        // Ми обмежуємо пошук одним товаром (limit: 1)
        fetchProducts({ title: id, offset: 0, limit: 1 }) // Намагаємося знайти товар, використовуючи ID як частину назви
            .then(response => {
                // Використовуємо find для додаткової перевірки, оскільки API може повернути схожі товари
                const foundProduct = response.data.find(p => String(p.id) === id);
                if (foundProduct) {
                    setProduct(foundProduct); // Зберігаємо знайдений товар
                } else {
                    setError("Товар не знайдено."); // Обробка випадку, коли товар не знайдено
                }
            })
            .catch(() => {
                setError("Не вдалося завантажити деталі товару."); // Обробка помилок мережі
            })
            .finally(() => setIsLoading(false)); // Вимикаємо індикатор завантаження
    }, [id]); // Ефект перезапуститься, якщо ID товару зміниться

    // --- УМОВНИЙ РЕНДЕРИНГ (Індикатори стану) ---
    // Якщо завантаження триває, показуємо повідомлення про завантаження
    if (isLoading) return <div className="container" style={{paddingTop: '3rem'}}>Завантаження деталей...</div>;
    // Якщо є помилка або товар не знайдено, відображаємо повідомлення
    if (error || !product) return <div className="container" style={{paddingTop: '3rem', color: 'var(--danger-color)'}}>{error || "Товар не знайдено."}</div>;

    // --- ОСНОВНА РОЗМІТКА СТОРІНКИ ---
    return (
        <div className="container" style={{paddingTop: '3rem', display: 'flex', gap: '2rem'}}>
            {/* Ліва колонка: Зображення */}
            <div style={{width: '50%'}}>
                {/* Головне зображення товару */}
                <img src={product.images[0]} alt={product.title} style={{ width: '100%', borderRadius: '8px', boxShadow: 'var(--shadow)' }} />
                {/* Галерея менших зображень (відображаємо всі зображення, крім першого) */}
                <div style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
                    {product.images.slice(1).map((img, index) => (
                        // Відображаємо додаткові мініатюри
                        <img key={index} src={img} alt={`${product.title} ${index + 2}`} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px'}} />
                    ))}
                </div>
            </div>

            {/* Права колонка: Інформація та кнопки */}
            <div style={{width: '50%'}}>
                {/* Назва товару */}
                <h1>{product.title}</h1>
                {/* Ціна товару */}
                <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--primary-color)'}}>{product.price} ₴</p>

                {/* Категорія товару */}
                <p><strong>Категорія:</strong> {product.category.name}</p>

                {/* Опис товару */}
                <h3 style={{marginTop: '2rem'}}>Опис товару:</h3>
                <p>{product.description}</p>

                {/* Кнопки взаємодії */}
                <div style={{marginTop: '2rem', display: 'flex', gap: '1rem'}}>
                    {/* Кнопка "Додати в кошик" */}
                    <button onClick={() => addToCart(product)} className="button primary" style={{padding: '0.8rem 2rem'}}>
                        Додати в кошик
                    </button>
                    {/* Кнопка "В улюблене" */}
                    <button onClick={() => addToFavorites(product)} className="button secondary">
                        В улюблене
                    </button>
                </div>
            </div>
        </div>
    );
};

// Експортуємо компонент
export default ProductDetailPage;