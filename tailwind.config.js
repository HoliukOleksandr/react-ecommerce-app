/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Це каже Tailwind, за якими файлами стежити
    ],
    theme: {
        extend: {
            // Тут ми додаємо твої лілові кольори з ЛР
            colors: {
                'primary': '#A78BFA',
                'danger': '#F472B6',
                'light-gray': '#f4f7f6',
                'text-color': '#2c3e50',
            }
        },
    },
    plugins: [],
}