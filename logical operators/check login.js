'use strict';

let checkUse = prompt('Хто ти є?');

if (checkUse === 'Admin') {
    let truePassword = prompt('Введіть пароль!');
    if (truePassword === 'TheMaster') {
        alert('Ласкаво просимо!');
    }
    else if (truePassword === '' || truePassword === null) {
        alert('Скасовано');
    } else {
            alert('Не вірний пароль!');
        }
}
    else if (checkUse === '' || checkUse === null) {
        alert('Скасовано!');
    } else {
        alert('Я вас не знаю');
    }




