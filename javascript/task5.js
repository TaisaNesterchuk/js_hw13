"use strict";
document.write('<h1>Задача 5</h1>');
document.write('<h2>З використанням замикань розробити ітератор, тобто функцію, що буде поступово за окремими викликами видавати по одне значення від заданого мінімального до заданого максимального. Якщо значення досягне максимального, то наступним буде мінімальне значення. З використанням цієї функції реалізувати перебір номерів місяців.</h2>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    /** Функція повертає іншу функцію-ітератор
      *
      * @param{number} min Мінімальне значення послідовності
      * @param{number} max Максимальне значення послідовності
      * @returns{() => number} Функція-ітератор без аргументів, що повертає наступне число
      */
    function getMonthIterator(min, max) {
        let current = min - 1;
        function getNextMonth() {
            current++;
            if (current > max)
                current = min;
            return current;
        }
        return getNextMonth;
    }
    const nextMonth = getMonthIterator(1, 12);
    for (let i = 0; i < 30; i++) {
        document.write(`${nextMonth()} `);
    }
}
