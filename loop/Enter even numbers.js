'use strict'
//Виведіть парні числа від 2 до 10, використовуючи цикл for.
for(let i = 2; i <= 10; i++){
    if(i % 2 !== 0)continue;
    alert(i)
}