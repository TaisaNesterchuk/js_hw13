"use strict";
document.write('<h1>Задача 8</h1>');
document.write('<h2>При старті питаємо у користувача чи хоче він читати новини. Якщо так, то одразу переходимо до сайту Ukr.Net, якщо ні, то через 20 секунд самі переходимо на сайт ukr.net.</h2>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    if (confirm('Бажаєте перейти на сайт Ukr.Net?')) {
        window.location.href = 'https://www.ukr.net';
    }
    else {
        setTimeout(() => {
            window.location.href = 'https://www.ukr.net';
        }, 20000);
    }
}
