// src/main.tsx

// Імпортуємо основну бібліотеку React
import React from 'react';
// Імпортуємо ReactDOM для взаємодії з DOM-деревом браузера
import ReactDOM from 'react-dom/client';
// Імпортуємо BrowserRouter для створення маршрутизації на основі історії браузера
import { BrowserRouter } from 'react-router-dom';

// Імпортуємо головний компонент нашого застосунку
import { App } from './App.tsx';
// Імпортуємо глобальні стилі для всього застосунку
import './styles/App.css';

// Знаходимо кореневий DOM-елемент (зазвичай <div id="root">)
ReactDOM.createRoot(document.getElementById('root')!).render(
    // <React.StrictMode> допомагає знайти потенційні проблеми під час розробки
    <React.StrictMode>
        {/* Компонент BrowserRouter огортає застосунок, вмикаючи маршрутизацію */}
        <BrowserRouter>
            {/* Головний компонент <App /> */}
            <App />
        </BrowserRouter>
    </React.StrictMode>
);

// Примітка: Цей файл є точкою входу (entry point) для всього застосунку.