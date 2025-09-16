"use strict";
document.write('<h1>Задача 7</h1>');
document.write('<h2>Тренажер додавання. Кожні 10 секунд користувачу задають випадковий приклад з додавання двох цифр і робиться перевірка.</h2>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    /**
     * Генерує приклад на додавання двох випадкових цифр (0–9)
     * та перевіряє відповідь користувача через prompt/alert.
     *
     */
    setInterval(() => {
        const num1 = Math.floor(Math.random() * 10);
        const num2 = Math.floor(Math.random() * 10);
        const sum = num1 + num2;
        const answer = prompt(`Скільки буде ${num1} + ${num2}?`);
        if (answer === null)
            return;
        if (Number(answer) === sum) {
            alert('Вірно!');
        }
        else {
            alert(`Невірно! Правильна відповідь: ${sum}`);
        }
    }, 10000);
}
