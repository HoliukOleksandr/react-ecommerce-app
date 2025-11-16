// Імпортуємо бібліотеку axios для виконання HTTP-запитів
import axios from 'axios';
// Імпортуємо TypeScript-типи для товарів і категорій з нашого проекту
import type { Product, Category } from '../types';
// Створюємо єдиний екземпляр axios (apiClient), як того вимагає патерн репозиторій
const apiClient = axios.create({
    // Встановлюємо базову URL-адресу для всіх запитів до API Platzi Fake Store
    baseURL: 'https://api.escuelajs.co/api/v1',
});

// Інтерфейс для параметрів фільтрації
interface FetchProductsParams {
    offset?: number; // Параметр для пагінації: скільки записів пропустити
    limit?: number; // Параметр для пагінації: скільки записів повернути
    title?: string; // Параметр для фільтрації за назвою товару
    price_min?: number; // Параметр для фільтрації за мінімальною ціною
    price_max?: number; // Параметр для фільтрації за максимальною ціною
    categoryId?: number; // Параметр для фільтрації за категорією
}

// Оновлюємо функцію, щоб вона приймала об'єкт з параметрами
export const fetchProducts = (params: FetchProductsParams) => {
    return apiClient.get<Product[]>('/products', { params });
};
// Ендпоінт (функція) для отримання списку продуктів
// Приймає об'єкт `params`, що містить всі фільтри та пагінацію
export const fetchCategories = () => {
    // Виконуємо GET-запит до ендпоінту '/products'
    // Об'єкт { params } автоматично перетворюється на рядок запиту в URL (наприклад, ?limit=10&title=...)
    return apiClient.get<Category[]>('/categories');
};