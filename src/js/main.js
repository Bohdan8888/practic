// Запропонуйте користувачу ввести число за допомогою prompt().
// Збережіть введене значення у змінну number.
// Перевірте, чи дорівнює змінна number числу 10:
//    Якщо так – виведіть повідомлення 'Вірно' у alert().
//    Якщо ні – виведіть 'Невірно'.

// Підказка: prompt завжди повертає рядок (String), тому перед перевіркою
// перетворіть значення на число за допомогою Number().

// const number = Number(prompt(10));
// if (number ===  10) {
//     alert('Вірно');

// } else {
//     alert('не вірно');

// }

// Написати функцію getUserInfo, яка приймає ім'я та вік користувача і повертає інформацію про нього у вигляді рядка.

// function getUserInfo(name, age){
// return `${name} is ${age} years old.`

// }

// console.log(getUserInfo('Anna', 25))
// // 'Anna is 25 years old.'

// console.log(getUserInfo('John', 30))
// // 'John is 30 years old.'

// Написати функцію convertMinutesToSeconds, яка приймає кількість хвилин і повертає кількість секунд.
// function convertMinutesToSeconds(minute){

//     const totalMinute = minute * 60;
//     return totalMinute

// }

// console.log(convertMinutesToSeconds(1)) // 60
// console.log(convertMinutesToSeconds(5)) // 300
// console.log(convertMinutesToSeconds(10)) // 600

// Написати функцію getProductCount, яка приймає рядок із кількістю товарів та повертає ціле число.
// function getProductCount(count){
//    return parseInt(count);
// }

// console.log(getProductCount('15 items')) // 15
// console.log(getProductCount('8 products')) // 8
// console.log(getProductCount('100 pieces')) // 100

// Написати функцію sumStrings, яка приймає два рядки з цілими числами, перетворює їх на числа та повертає суму.

// function sumStrings(num1, num2){

// return Number(num1) + Number(num2);
// }

// console.log(sumStrings('10', '20')) // 30
// console.log(sumStrings('15', '5')) // 20
// console.log(sumStrings('100', '200')) // 300

// const greet = (name) =>{
// return `Hello ${name || "Guest"}!`
// }

// console.log(greet('Anna')) // 'Hello, Anna!'
// console.log(greet('Max')) // 'Hello, Max!'
// console.log(greet()) // 'Hello, Guest!

// Написати функцію getPurchaseInfo, яка приймає назву товару, його ціну та кількість. Функція повинна повертати рядок із загальною вартістю покупки.

// const getPurchaseInfo = (name, price, quantyti) =>{

// const totalPrice = price * quantyti;
// return `You bought ${quantyti} ${name}(s). Total: ${totalPrice}  USD.`

// }

// console.log(getPurchaseInfo('Book', 20, 3))
// // 'You bought 3 Book(s). Total: 60 USD.'

// console.log(getPurchaseInfo('Pen', 5, 4))
// // 'You bought 4 Pen(s). Total: 20 USD.'

/*Task-1*/
// Написати функцію getAverageGrade, яка приймає три оцінки та повертає середній бал, округлений до двох знаків після коми.

// function getAverageGrade(n1, n2, n3) {
//     const total = n1 + n2 + n3;
//     const totalAveraga = total / 3;
//     return totalAveraga.toFixed(2);
// }

// console.log(getAverageGrade(10, 9, 8)); // '9.00'
// console.log(getAverageGrade(12, 10, 9)); // '10.33'
// console.log(getAverageGrade(7, 8, 10)); // '8.33'

// const convertToUah = (summ, convert) =>{
// const totalPrice = summ * convert;
// return totalPrice.toFixed(2)
// };

// console.log(convertToUah(10.5, 41.25)) // '433.13'
// console.log(convertToUah(20, 40.5)) // '810.00'
// console.log(convertToUah(15.75, 42)) // '661.50'

// const getRandomLetter =(words) =>{

// return words[Math.round(Math.random()  * words.length)];

// }

// console.log(getRandomLetter('JavaScript')) // наприклад, 'a'
// console.log(getRandomLetter('Привіт')) // наприклад, 'в'
// console.log(getRandomLetter('Компьютер')) // наприклад, 'п'

// const createProfile = (name, secondName, dateYear) => {

// const lengthName = name.replace(","," ") + secondName.replace("", " ");
// const yearOld =  2026 - dateYear;
// const random = Math.round(Math.random() * 8999 + 1000);

// return `Профіль: ${lengthName}. Вік: ${yearOld}. ID: ${random}.`

// }

// console.log(createProfile('Андрій', 'Коваленко', 2000))
// // 'Профіль: Андрій Коваленко. Вік: 26. ID: 5831. Довжина імені: 16.'

// console.log(createProfile('Марія', 'Шевченко', 1998))
// // 'Профіль: Марія Шевченко. Вік: 28. ID: 1942. Довжина імені: 15.

// const getCandyOrder = (price, onePrice, many) => {
// let totalPrice =  price * onePrice;
// let change =  many - totalPrice;

// return `Вартість: ${totalPrice.toFixed(2)} грн. Решта: ${change.toFixed(2)} грн.`
// };

// console.log(getCandyOrder(5.5, 10, 100))
// 'Вартість: 55.00 грн. Решта: 45.00 грн.'
// console.log(getCandyOrder(7.25, 4, 50))
// 'Вартість: 29.00 грн. Решта: 21.00 грн.'

// const calculateDiscount = (price, firstdDiscounds, secondDiscounds) =>{
// const maxDiscount = Math.max(firstdDiscounds, secondDiscounds);
// const mathMax = maxDiscount * price / 100;
// const priceDiscount  = price - mathMax;
// return `Початкова ціна: ${price.toFixed(2)} грн. Кінцева ціна: ${priceDiscount.toFixed(2)} грн. Економія: ${mathMax.toFixed(2)} грн.`

//  };

// console.log(calculateDiscount(1000, 10, 20))
// 'Початкова ціна: 1000.00 грн. Кінцева ціна: 800.00 грн. Економія: 200.00 грн.'
// console.log(calculateDiscount(500, 15, 10))
// 'Початкова ціна: 500.00 грн. Кінцева ціна: 425.00 грн. Економія: 75.00 грн.'

// const calculateMonthlyExpenses = (priceFood, transport, comunalka, holidays) =>{

// const totalPriceForLife = priceFood + transport + comunalka + holidays;

// const totalPriceMidle = totalPriceForLife / 30;

// const toMatchMany = Math.max(priceFood, transport, comunalka, holidays);

// return `Витрати: ${totalPriceForLife.toFixed(2)} грн. На день: ${totalPriceMidle.toFixed(2)} грн. Найбільша категорія: ${toMatchMany.toFixed(2)} грн.`;

// };
// console.log(calculateMonthlyExpenses(6000, 1500, 2500, 2000))
// 'Витрати: 12000.00 грн. На день: 400.00 грн. Найбільша категорія: 6000.00 грн.'
// console.log(calculateMonthlyExpenses(4000, 3000, 2000, 1000))
// 'Витрати: 10000.00 грн. На день: 333.33 грн. Найбільша категорія: 4000.00 грн.'

/*Task-16*/
// Напишіть функцію findCommonElements(arr1, arr2),
// яка знаходить елементи, що є одночасно
// в обох масивах.
//
// Використовуйте вкладені цикли.
//
// Приклад:
// findCommonElements([1, 2, 3, 4], [3, 4, 5, 6])
//
// Результат: [3, 4]

// const findCommonElements = (arr1, arr2) =>{
// let result = []
// for (const item1 of arr1) {
//     for (const item2 of arr2) {
//         if (item1 === item2) {
//            result.push(item2)
//         }
//     }

// }

// return(result)

// };

// console.log( findCommonElements([1, 2, 3, 4], [3, 4, 5, 6]));

/*Task-17*/
// Напишіть функцію getAllMatches(array),
// яка формує список усіх можливих футбольних матчів
// між командами.
//
// Використовуйте вкладені цикли.
//
// Приклад:
// getAllMatches(["Барселона", "Реал", "Ліверпуль", "Баварія"])
//
// Результат:
// [
//   "Барселона - Реал",
//   "Барселона - Ліверпуль",
//   "Барселона - Баварія",
//   "Реал - Ліверпуль",
//   "Реал - Баварія",
//   "Ліверпуль - Баварія"
// ]
//
// Кожна команда повинна зіграти з іншою лише один раз.
// Команда не може грати сама із собою.
// Матчі у зворотному порядку вважаються однаковими.

// const getAllMatches = (array) => {
//   let result = [];

//   for (const item of array) {
//     for (const team of array) {
//       if (item !== team) {
//         if (!result.includes(`${team} - ${item}`)) {
//           result.push(`${item} - ${team}`);
//         }
//       }
//     }
//   }

//   return result;
// };

// console.log( getAllMatches(["Барселона", "Реал", "Ліверпуль", "Баварія"]));

/*Task-18*/
// Напишіть функцію findPairs(array, target),
// яка знаходить усі пари чисел,
// сума яких дорівнює target.
//
// Використовуйте вкладені цикли.
//
// Приклад:
// findPairs([1, 2, 3, 4, 5, 6], 7)
//
// Результат:
// [[1, 6], [2, 5], [3, 4]]

// const findPairs = (array, target)=>{
// let item =[]

// for (let i = 0; i < array.length; i++) {
//   for (let j = i + 1; j < array.length; j++) {
//   if (array[i] + array[j] === target) {
//  item.push([array[i], array[j]]);
//   }

//   }

// };

//   return item

// };
// console.log(findPairs([1, 2, 3, 4, 5, 6], 7));

/*Task-19*/
// Напишіть функцію printMatrix(matrix),
// яка виводить усі елементи двовимірного масиву
// у консоль.
//
// Використовуйте вкладені цикли.
//
// const matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
//
// Результат:
// 1 2 3
// 4 5 6
// 7 8 9

// const matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];

// const printMatrix = (matrix)=>{
// // for (let a = 0; a < matrix.length; a++) {
// // let strouk = ""
// // for (let b = 0; b < matrix[a].length; b++){
// // strouk += matrix[a][b] + " "

// // }
// // console.log(strouk);

// // }

// for (const item of matrix) {

//     let row = ""
//     for (const number of item) {

//         row += number + " "
//     }
//     console.log(row.trim());

// }

// }
// printMatrix(matrix);

/*Task-20*/
// Є два масиви з іменами та прізвищами.
// //
// const names = ["Anna", "John", "Kate"];
// const surnames = ["Smith", "Brown", "Wilson"];|
//
// Напишіть функцію createFullNames(names, surnames),
// яка створює всі можливі комбінації імен
// та прізвищ.
//
// Використовуйте вкладені цикли.
//
// Результат:
// [
//   "Anna Smith",
//   "Anna Brown",
//   "Anna Wilson",
//   "John Smith",
//   "John Brown",
//   "John Wilson",
//   "Kate Smith",
//   "Kate Brown",
//   "Kate Wilson"
// ]

// const names = ["Anna", "John", "Kate"];
// const surnames = ["Smith", "Brown", "Wilson"];
// const  createFullNames = (names, surnames) => {
//     let totalName = []
// // for (let i = 0; i < names.length; i++) {
// //   for (let f = 0; f < surnames.length; f++) {
// //        totalName.push(`${names[i]} ${surnames[f]}`)

// //   }

// // }
// // return totalName;
// for (const item1 of names) {

//     for (const item2 of surnames) {
//         totalName.push(`${item1} ${item2}`)

//     }

// }
// return totalName

// };

//  console.log(createFullNames(names, surnames));

/*Task-21*/
// Створіть функцію createProfile(), яка приймає
// ім'я, вік та місто користувача.
//
// Якщо місто не передане, використовуйте "C".
// Якщо вік не переданий, використовуйте 18.
//
// Функція повинна повертати рядок із даними користувача.
//
// Приклади:
// createProfile("Anna", 25, "London")
// createProfile("Peter")
//
// Для першого виклику:
// "Name: Anna, Age: 25, City: London"
//
// Для другого виклику:
// "Name: Peter, Age: 18, City: Unknown city"

// const createProfile = (name, age, city) =>{
// return `"Name: "${name}", Age: ${age || 18}, City: ${city || "Unknown city"}"`
// }
// console.log(createProfile("Anna", 25, "London"));
// console.log(createProfile("Peter"));

/*Task-22*/
// Є масив категорій товарів:
//
// const categories = [
//   ["Phones", "Tablets", "Laptops"],
//   ["T-shirts", "Jeans", "Shoes"],
//   ["Milk", "Bread", "Cheese"]
// ];
//
// Створіть функцію printCatalog(), яка виводить
// усі категорії та товари.
//
// Кожна категорія повинна мати свій номер,
// а товари — нумерацію всередині категорії.
//
// Результат:
// 1. Electronics
//    1. Phones
//    2. Tablets
//    3. Laptops
//
// 2. Clothes
//    1. T-shirts
//    2. Jeans
//    3. Shoes

// const categories = [
//   ["Phones", "Tablets", "Laptops"],
//   ["T-shirts", "Jeans", "Shoes"],
//   ["Milk", "Bread", "Cheese"]
// ];
// const categoryNames = ["Electronics", "Clothes", "Food"];

// const  printCatalog = () => {

// for (let i = 0; i < categoryNames.length; i++) {
// console.log(`${i + 1}. ${categoryNames[i]}`);
// for (let f = 0; f < categories[i].length; f++){
// console.log(`${f + 1}. ${categories[i][f]}`);

// }

// }

// };

// printCatalog()

/*Task-23*/
// Є масив місць у кінотеатрі:
//
// const seats = [
//   ["free", "free", "busy"],
//   ["busy", "free", "free"],
//   ["free", "busy", "free"]
// ];
//
// Створіть функцію findFreeSeats(), яка знаходить
// усі вільні місця в кінотеатрі.
//
// Функція повинна повертати масив рядків,
// у яких вказані номер ряду та номер місця.
//
// Нумерація рядів та місць повинна починатися з 1.
//
// Використовуйте вкладені цикли.
//
// Результат:
// [
//   "Row 1, Seat 1",
//   "Row 1, Seat 2",
//   "Row 2, Seat 2",
//   "Row 2, Seat 3",
//   "Row 3, Seat 1",
//   "Row 3, Seat 3"
// ]
// const seats = [
//   ["free", "free", "busy"],
//   ["busy", "free", "free"],
//   ["free", "busy", "free"]
// ];
// const findFreeSeats = () => {
//       let total = []
// for (let i = 0; i < seats.length; i++){
// for(let f = 0; f < seats[i].length; f++){
// if (seats[i][f] === "free") {
//     total.push(`Row ${i + 1} Seat ${f + 1}`)
// }

// }
// }
// return total

// }

// console.log(findFreeSeats());

// const categories = [
//   [
//     { name: "Phone", stock: 5 },
//     { name: "Tablet", stock: 0 }
//   ],
//   [
//     { name: "Laptop", stock: 3 },
//     { name: "Monitor", stock: 0 }
//   ],
//   [
//     { name: "Mouse", stock: 10 },
//     { name: "Keyboard", stock: 0 }
//   ]
// ];
// const getAvailableProducts = (categories) =>{
// let result = []
// for (const item of categories) {

//   for (const item1 of item) {
// if (item1.stock >0) {
//  result.push(item1.name)
// }

//   }
// }
// return result

// };

// console.log(getAvailableProducts(categories));

// // ["Phone", "Laptop", "Mouse"]

// const departments = [
//   [
//     { name: "Anna", salary: 1500 },
//     { name: "John", salary: 900 }
//   ],
//   [
//     { name: "Kate", salary: 2000 },
//     { name: "Mike", salary: 800 }
//   ],
//   [
//     { name: "Alex", salary: 1200 },
//     { name: "Emma", salary: 2500 }
//   ]
// ];

// const getEmployees = (departments, minSalary) => {
// let result = []

//   for (const item of departments) {
//   for (const item1 of item) {
//    if (item1.salary >= minSalary) {
//    result.push(`${item1.name}: $${item1.salary}`)
//    }

//   }
// }
//  return result

// }

// console.log(getEmployees(departments, 1500));

// // [
// //   "Anna: $1500",
// //   "Kate: $2000",
// //   "Emma: $2500"
// // ]

// console.log(getEmployees(departments, 3000));
// // []

// const categories = [
//   [
//     { name: "Phone", price: 500, stock: 3 },
//     { name: "Tablet", price: 300, stock: 2 },
//   ],
//   [
//     { name: "Laptop", price: 1000, stock: 4 },
//     { name: "Monitor", price: 200, stock: 0 },
//   ],
//   [
//     { name: "Mouse", price: 50, stock: 10 },
//     { name: "Keyboard", price: 100, stock: 5 },
//   ],
// ];

// const getInventoryValue = (categories) => {
//   let totalPrice = 0;

//   for (const item of categories) {
//     for (const item1 of item) {
//       let total = item1.price * item1.stock;
//     totalPrice += total
//     }
//   }
//   return totalPrice
// };

// console.log(getInventoryValue(categories));
// // 7100

// const users = [
//   { id: 1, name: "Anna", age: 25, role: "admin", isActive: true },
//   { id: 2, name: "John", age: 19, role: "user", isActive: false },
//   { id: 3, name: "Kate", age: 17, role: "user", isActive: true },
//   { id: 4, name: "Mike", age: 30, role: "user", isActive: true },
//   { id: 5, name: "Alex", age: 22, role: "admin", isActive: true }
// ];
// const getUsersByRole = (users, role) =>{
// return users
// .filter((item)=> item.age >= 18 && item.isActive === true && item.role === role)
// .map((item)=> {
//   return {
//     id: item.id,
//     name: item.name
//   }
// })

// }

// console.log(getUsersByRole(users, "admin"));

// // [
// //   { id: 1, name: "Anna" },
// //   { id: 5, name: "Alex" }
// // ]

// console.log(getUsersByRole(users, "user"));

// // [
// //   { id: 4, name: "Mike" }
// // ]

// console.log(getUsersByRole(users, "manager"));
// // []

// const products = [
//   { id: 1, name: "Laptop", price: 1200, stock: 5 },
//   { id: 2, name: "Mouse", price: 50, stock: 0 },
//   { id: 3, name: "Monitor", price: 300, stock: 3 },
//   { id: 4, name: "Keyboard", price: 100, stock: 8 }
// ];
// const prepareProducts = (products) =>{
// return products
// .filter((item)=> item.stock > 0)
// .map((item)=>{
//   return{...item ,totalValue: item.price * item.stock
//   }

// })

// }

// console.log(prepareProducts(products));

// // [
// //   { id: 1, name: "Laptop", price: 1200, stock: 5, totalValue: 6000 },
// //   { id: 3, name: "Monitor", price: 300, stock: 3, totalValue: 900 },
// //   { id: 4, name: "Keyboard", price: 100, stock: 8, totalValue: 800 }
// // ]
/* Task-30 */

// Є масив товарів у кошику:

// const cart = [
//   { id: 1, name: "Laptop", quantity: 2, stock: 5 },
//   { id: 2, name: "Mouse", quantity: 3, stock: 2 },
//   { id: 3, name: "Monitor", quantity: 1, stock: 4 },
//   { id: 4, name: "Keyboard", quantity: 5, stock: 3 }
// ];

// Напишіть функцію validateCart(cart),
// яка перевіряє, чи можна оформити замовлення.
//
// quantity — кількість товару, яку хоче купити користувач.
// stock — кількість товару на складі.
//
// Функція повинна знаходити всі товари,
// у яких quantity більше за stock.
//
// Функція повинна повертати об'єкт із двома властивостями:
//
// canCheckout — true, якщо всіх товарів достатньо,
// або false, якщо хоча б одного товару недостатньо.
//
// unavailableProducts — масив назв товарів,
// яких недостатньо на складі.
//
// Початковий масив змінювати не можна.
//
// Приклад:
// validateCart(cart);
//
// Результат:
// {
//   canCheckout: false,
//   unavailableProducts: ["Mouse", "Keyboard"]
// }
//
// Якщо всіх товарів достатньо:
// {
//   canCheckout: true,
//   unavailableProducts: []
// }

// const cart = [
//   { id: 1, name: "Laptop", quantity: 2, stock: 5 },
//   { id: 2, name: "Mouse", quantity: 3, stock: 2 },
//   { id: 3, name: "Monitor", quantity: 1, stock: 4 },
//   { id: 4, name: "Keyboard", quantity: 5, stock: 3 }
// ];

// const validateCart = (cart)=>{

// const carts =  cart

// .filter((item1)=> item1.quantity > item1.stock)
// .map((item)=> item.name)
// return {
//      canCheckout: carts.length === 0,
//      unavailableProducts: carts
// }

// }

// console.log(validateCart(cart));

// // {
// //   canCheckout: false,
// //   unavailableProducts: ["Mouse", "Keyboard"]
// // }

// const users = [
//   { id: 1, name: "Anna", isVerified: true },
//   { id: 2, name: "John", isVerified: false },
//   { id: 3, name: "Kate", isVerified: true },
//   { id: 4, name: "Mike", isVerified: false }
// ];
// const checkUsers = (users) =>{
// const allVerified = users
// .filter((item)=> item.isVerified === false)
// .map((item)=> item.name)
// return {
//     allVerified: allVerified.length === 0,
//      unverifiedCount: allVerified.length,
//      unverifiedNames: allVerified
// }
// }

// console.log(checkUsers(users));

/*Task-1*/
// Напишіть скрипт, який для об'єкту user, послідовно:
// 1 - додасть поле mood зі значенням 'happy',
// 2 - замінить hobby на 'skydiving',
// 3 - замінить значення premium на false,
// 4 - виведе зміст об'єкта user у форматі
// '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//     name: "John",
//     age: 20,
//     hobby: "tenis",
//     premium: true,
//   };

/*Task-2*/
// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
//   };

/*Task-3*/
// Напишіть функцію getProperty(obj, key),
// яка повертає значення властивості за ключем.
// Якщо такої властивості немає,
// поверніть undefined.

// const product = {
//   name: "Phone",
//   price: 15000,
//   color: "white",
// };

// const getProperty = (obj, key) =>{
//  return obj[key];

// }

// console.log(getProperty(product, "price"));
// console.log(getProperty(product, "name"));
// console.log(getProperty(product, "weight"));

/*Task-4*/
// Напишіть функцію updateProperty(obj, key, value),
// яка змінює значення властивості.
// Якщо властивості немає,
// додайте її до об'єкта.

// const user = {
//   name: "Alex",
//   age: 20,
// };

// const  updateProperty = (obj, key, value) => {
// obj[key] = value;

// return obj

// }
// console.log(updateProperty(user, "name", "Alex"));
// console.log(updateProperty(user, "sity", "odessa"));

/*Task-5*/
// Напишіть функцію getStringValues(obj),
// яка повертає новий масив,
// що містить тільки рядкові значення об'єкта.

// const data = {
//   name: "Alex",
//   age: 25,
//   city: "Kyiv",
//   isOnline: true,
//   score: 100,
// };
// const getStringValues = (obj) => {
// let source = []
// for (const key in obj) {
//     if (typeof obj[key] === "string"){
// source.push(obj[key])
//     }

// }
// return source
// }
// console.log(getStringValues(data));

/*Task-6*/
// Напишіть функцію invertObject(obj),
// яка міняє місцями ключі та значення об'єкта.
// Наприклад: { a: 1 } повинно стати { 1: "a" }.

// const colors = {
//   red: "ff0000",
//   green: "00ff00",
//   blue: "0000ff",
// };

/*Task-7*/
// Напишіть функцію getEmptyValues(obj),
// яка повертає масив ключів властивостей,
// значення яких дорівнює null,
// undefined або порожньому рядку.

// const user = {
//   name: "Alex",
//   email: "",
//   age: null,
//   city: "Kyiv",
//   phone: undefined,
// };
// const user = {
//   name: 'Alex',
//   email: '',
//   age: null,
//   city: 'Kyiv',
//   phone: undefined,
// };
// /*
// key = 'name'
// if !obj['name'] -> !'Alex' // if не спрацюе

// key = 'email'
// if !obj['email'] -> !'' // if спрацюе
// {
// result.push('email')
// }
// */
// function getEmptyValues(obj) {
//   const result = [];
//   for (key in obj) {
//     if (!obj[key]) {
//       result.push(key);
//     }
//   }
//   return result;

// const result = {};
// for (key in obj) {
//     if(!obj[key]) {
//         result[key] = obj[key];
//     }
// }
// return Object.keys(result);
// }
// console.log(getEmptyValues(user));

/*Task-8*/
// Напишіть функцію findKeyByValue(obj, value),
// яка знаходить та повертає ключ,
// значення якого дорівнює переданому value.
// Якщо значення не знайдено, поверніть null.

// const user = {
//   name: "Alex",
//   city: "Kyiv",
//   country: "Ukraine",
//   hobby: "football",
// };
// const  findKeyByValue = (obj, value) => {
// for (const item of Object.keys(obj)) {
//     if (obj[item] === value) {
//         return item;
//     }
// }

// return null;

// }
// console.log(findKeyByValue(user,"Kyiv"));

/*Task-9*/
// Напишіть функцію filterObject(obj, keys),
// яка повертає новий об'єкт,
// що містить тільки властивості,
// ключі яких є в масиві keys.

// const user = {
//   name: "Alex",
//   age: 25,
//   city: "Kyiv",
//   email: "alex@gmail.com",
//   hobby: "football",
// };

// const keys = ["name", "email", "age"];
// const filterObject = (obj, keys) =>{
//  let object = {};
// for (const item of keys) {
//     if (Object.hasOwn(obj, item)) {
//         object[item] = obj[item]
//     }
// }
// return object;
// };
// console.log(filterObject(user, keys));

/*Task-10*/
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'
// const calculator = {
// read(a, b){
//     this.a = a,
//     this.b = b
// },
// sum() {
//     if (this.exist()) {
//          return  this.a + this.b
//     }
// return "No such propeties";

// },
// exist(){
// return Object.hasOwn(this, "a")&&
// Object.hasOwn(this, "b");
// },

// mult(){
//  if (this.exist()) {
//          return  this.a * this.b
//     }
// return "No such propeties";

// }
// }

// calculator.read(20,5)
// console.log(calculator.sum());
// console.log(calculator.mult());
// console.log(calculator.exist());

/*Task-11*/
// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
//   ];

//   const calcTotalPrice = (fruits, fruitName) =>{
// const totalPrice =  fruits
// .filter((item)=> item.name === fruitName)
// .reduce((total, item)=>{
// const totalFruit = item.price * item.quantity
// return totalFruit + total
// },0)

// return totalPrice
//   }
// console.log(calcTotalPrice(fruits, "Яблуко"));
// console.log(calcTotalPrice(fruits, "Апельсин"));
// console.log(calcTotalPrice(fruits, "Банан"));
// console.log(calcTotalPrice(fruits, "Груша"));
// console.log(calcTotalPrice(fruits, "Виноград"));
// console.log(calcTotalPrice(fruits, "Ківі"));

//  Task-16 */
// Створіть об'єкт student з методами:
//
// setGrades(math, english, physics) - зберігає три оцінки,
// getAverage() - повертає середню оцінку,
// getMinGrade() - повертає найменшу оцінку,
// getMaxGrade() - повертає найбільшу оцінку,
// isExcellent() - перевіряє, чи всі оцінки не менші за 10.
//
// Умови:
// 1. Оцінки повинні бути від 1 до 12.
// 2. Якщо оцінки не задані, методи повертають "No grades".
//
// const student = {
//   setGrades(math, english, physics) {
//     if (
//       math >= 1 &&
//       math <= 12 &&
//       english >= 1 &&
//       english <= 12 &&
//       physics >= 1 &&
//       physics <= 12
//     ) {
//       this.math = math;
//       this.english = english;
//       this.physics = physics;
//     }
//   },
//   getAverage() {
//     if (
//       this.math === undefined ||
//       this.english === undefined ||
//       this.physics === undefined
//     ) {
//       return "No grades";
//     }
//     return (this.math + this.english + this.physics) / 3;
//   },
//   getMinGrade() {
//     if (
//       this.math === undefined ||
//       this.english === undefined ||
//       this.physics === undefined
//     ) {
//       return "No grades";
//     }
//     return Math.min(this.math, this.english, this.physics);
//   },
//   getMaxGrade() {
//     if (
//       this.math === undefined ||
//       this.english === undefined ||
//       this.physics === undefined
//     ) {
//       return "No grades";
//     }
//     return Math.max(this.math, this.english, this.physics);
//   },
//   isExcellent() {
//     return this.math >= 10 && this.english >= 10 && this.physics >= 10;
//   },
// };
// student.setGrades(10, 11, 12);
// console.log(student.getAverage());
// console.log(student.getMinGrade());
// console.log(student.getMaxGrade());
// console.log(student.isExcellent());

// const bankAccount = {
//   owner: "Alex",
//   balance: 5000,
//   dailyLimit: 2000,
//   withdrawnToday: 0,
//   isBlocked: false,

//   deposit(amount) {
//     if (amount > 0 && !this.isBlocked) {
//       this.balance += amount;
//     }
//   },
//   canWithdraw(amount) {
//     if (
//       amount > 0 &&
//       this.balance >= amount &&
//       !this.isBlocked &&
//       this.withdrawnToday + amount <= this.dailyLimit
//     ) {
//       return true;
//     } else {
//       return false;
//     }
//   },
//   withdraw(amount) {
//     if (this.canWithdraw(amount)) {
//       this.balance -= amount
//       this.withdrawnToday += amount
//       return true
//     }else{
//       return false
//     }
//   },

//   blockAccount() {
//     this.isBlocked = true
//   },
//   unblockAccount() {
//     this.isBlocked = false
//   },
//   resetDailyLimit() {
//     this.withdrawnToday  = 0
//   }
// };

// bankAccount.deposit(1000);

// console.log(bankAccount.balance); // 6000

// console.log(bankAccount.withdraw(1500)); // true
// console.log(bankAccount.balance); // 4500
// console.log(bankAccount.withdrawnToday); // 1500

// console.log(bankAccount.withdraw(600)); // false
// console.log(bankAccount.withdraw(500)); // true

// console.log(bankAccount.balance); // 4000
// console.log(bankAccount.withdrawnToday); // 2000

// bankAccount.resetDailyLimit();

// console.log(bankAccount.withdrawnToday); // 0

// bankAccount.blockAccount();

// console.log(bankAccount.withdraw(100)); // false

// bankAccount.unblockAccount();

// console.log(bankAccount.withdraw(100)); // true
// console.log(bankAccount.balance); // 3900

// const hotelRoom = {
//   roomNumber: 205,
//   pricePerNight: 1500,
//   maxGuests: 3,
// //   isBooked: false,
// //   guestName: null,
// //   guests: 0,
// //   nights: 0,

// // canBook(guests, nights){
// //   return !this.isBooked && guests > 0 && guests <= this.maxGuests && nights > 0

// // },
// // book(name, guests, nights){

// // if (!this.canBook( guests, nights)) {
// //   return false
// // }
// // this.guestName = name;
// // this.guests = guests;
// // this.nights = nights;
// // this.isBooked = true
// // return true
// // },
// // getTotalPrice(){
// // if (!this.isBooked) {
// // return 0
// // }
// //   return this.pricePerNight * this.nights

// // },
// // extendStay(nights){
// // if (this.isBooked && nights > 0) {
// //   this.nights += nights
// // }
// // },
// // cancelBooking(){
// // this.isBooked = false;
// // this.guestName = null;
// // this.guests = 0;
// // this.nights = 0;
// // }

// // };

// // console.log(hotelRoom.book("Alex", 4, 3)); // false
// // console.log(hotelRoom.book("Alex", 2, 3)); // true

// // console.log(hotelRoom.isBooked); // true
// // console.log(hotelRoom.getTotalPrice()); // 4500

// // console.log(hotelRoom.book("John", 1, 2)); // false

// // hotelRoom.extendStay(2);

// // console.log(hotelRoom.nights); // 5
// // console.log(hotelRoom.getTotalPrice()); // 7500

// // hotelRoom.cancelBooking();

// // console.log(hotelRoom.isBooked); // false
// // console.log(hotelRoom.guestName); // null
// // console.log(hotelRoom.guests); // 0
// // console.log(hotelRoom.nights); // 0
// // console.log(hotelRoom.getTotalPrice()); // 0

// // const subscription = {
// //   username: "Alex",
// //   balance: 500,
// //   plan: null,
// //   daysLeft: 0,
// //   isActive: false,

// //   plans: {
// //     basic: 100,
// //     premium: 250,
// //     family: 400
// //   },
// // deposit(amount){
// // if (amount > 0) {
// //   this.balance += amount
// // }
// // },
// // canSubscribe(plan){
// //  return (
// //     this.plans[plan] !== undefined &&
// //     this.balance >= this.plans[plan] &&
// //     !this.isActive
// //   );
// // },
// // subscribe(plan){
// // if (this.canSubscribe(plan)) {
// // this.balance -= this.plans[plan];
// //   this.plan = plan;
// // this.isActive = true;
// // this.daysLeft = 30;
// // return true
// // }else{
// //   return false
// // }
// // },
// // passDays(days) {
// //   if (this.isActive && days > 0) {
// //     this.daysLeft -= days;

// //     if (this.daysLeft <= 0) {
// //       this.cancelSubscription();
// //     }
// //   }
// // },
// // cancelSubscription(){
// // this.isActive = false;
// // this.daysLeft = 0;
// // this.plan = null;
// // }
// // };

// // console.log(subscription.subscribe("premium")); // true
// // console.log(subscription.balance); // 250
// // console.log(subscription.plan); // "premium"
// // console.log(subscription.daysLeft); // 30
// // console.log(subscription.isActive); // true

// // console.log(subscription.subscribe("basic")); // false

// // subscription.passDays(10);

// // console.log(subscription.daysLeft); // 20

// // subscription.passDays(25);

// // console.log(subscription.daysLeft); // 0
// // console.log(subscription.isActive); // false
// // console.log(subscription.plan); // null

// // console.log(subscription.subscribe("family")); // false

// // subscription.deposit(200);

// // console.log(subscription.subscribe("family")); // true
// // console.log(subscription.balance); // 50

// // const wishlist = {
// //   products: [
// //     { id: 1, name: "Laptop", price: 25000 },
// //     { id: 2, name: "Mouse", price: 1500 },
// //     { id: 3, name: "Keyboard", price: 3000 }
// //   ],
// // addProduct(product){
// //     const someId = this.products.some((item)=> item.id === product.id);
// //     if (product.price > 0 && !someId) {
// //         this.products.push(product)
// //         return true
// //     }else{
// //         return false
// //     }

// // },
// // removeProduct(productId){
// //  const index = this.products.findIndex((item)=> item.id === productId);
// // if (index !== -1) {
// //     this.products.splice(index, 1)
// //     return true
// // } else {
// //     return false
// // }
// // },
// // getTotalPrice(){
// // const totalPrice = this.products.reduce((total, item)=> item.price + total ,0)
// // return totalPrice
// // },
// // };

// // console.log(wishlist.getTotalPrice());
// // // 29500

// // console.log(wishlist.addProduct({
// //   id: 4,
// //   name: "Monitor",
// //   price: 8000
// // }));
// // // true

// // console.log(wishlist.addProduct({
// //   id: 2,
// //   name: "Mouse",
// //   price: 1500
// // }));
// // // false

// // console.log(wishlist.addProduct({
// //   id: 5,
// //   name: "Headphones",
// //   price: -500
// // }));
// // // false

// // console.log(wishlist.getTotalPrice());
// // // 37500

// // console.log(wishlist.removeProduct(1));
// // // true

// // console.log(wishlist.removeProduct(99));
// // // false

// // console.log(wishlist.getTotalPrice());
// // // 12500

// // const phoneBook = {
// //   contacts: [
// //     { id: 1, name: "Alex", phone: "0501234567" },
// //     { id: 2, name: "David", phone: "0671234567" },
// //     { id: 3, name: "John", phone: "0931234567" }
// //   ],

// //   addContact(contact) {
// // const someId = this.contacts.some((item)=> item.id === contact.id)
// // if (!someId && contact.name !== "" && contact.phone !== "") {
// //     this.contacts.push(contact)
// //     return true
// // } else {
// //     return false
// // }
// //   },

// //   removeContact(contactId) {
// // const filterContact = this.contacts.filter((item)=> item.id !== contactId)
// // if (filterContact.length !== this.contacts.length) {
// //     this.contacts = filterContact
// //     return true
// // } else {
// //     return false
// // }
// //   },

// //   changePhone(contactId, newPhone) {
// // const someId = this.contacts.find((item)=> item.id === contactId)
// // if (newPhone !== "" && someId) {
// //     someId.phone = newPhone
// //     return true
// // } else {
// //     return false
// // }

// //   }
// // };
// // console.log(phoneBook.addContact({
// //   id: 4,
// //   name: "Max",
// //   phone: "0991234567"
// // })); // true

// // console.log(phoneBook.addContact({
// //   id: 1,
// //   name: "Alex",
// //   phone: "0501234567"
// // })); // false

// // console.log(phoneBook.addContact({
// //   id: 5,
// //   name: "",
// //   phone: "0991234567"
// // })); // false

// // console.log(phoneBook.removeContact(2)); // true
// // console.log(phoneBook.removeContact(99)); // false

// // console.log(phoneBook.changePhone(1, "0509999999")); // true
// // console.log(phoneBook.changePhone(99, "0509999999")); // false
// // console.log(phoneBook.changePhone(3, "")); // false

// // console.log(phoneBook.contacts);
// // // [
// // //   { id: 1, name: "Alex", phone: "0509999999" },
// // //   { id: 3, name: "John", phone: "0931234567" },
// // //   { id: 4, name: "Max", phone: "0991234567" }
// // // ]

// // const userManager = {
// //   users: [
// //     { id: 1, name: "Alex", isBlocked: false },
// //     { id: 2, name: "David", isBlocked: true },
// //     { id: 3, name: "John", isBlocked: false }
// //   ],

// //   addUser(user) {
// //     const findId = this.users.some((item)=> item.id === user.id)
// //     if (user.name  !== "" && !findId) {
// //         this.users.push(user)
// //         return true
// //     } else {
// //         return false
// //     }
// //   },

// //   removeUser(userId) {
// //     const filterId = this.users.filter((item)=> item.id !== userId)
// //     if (this.users.length !== filterId.length) {
// //         this.users = filterId
// //         return true;
// //     } else {
// //         return false
// //     }
// //   },

// //   blockUser(userId) {
// //      const findId = this.users.find((item)=> item.id === userId)
// //      if (findId && !findId.isBlocked) {
// //         findId.isBlocked = true;
// //         return true
// //      } else {
// //         return false
// //      }
// //   }
// // };
// // console.log(userManager.addUser({
// //   id: 4,
// //   name: "Max",
// //   isBlocked: false
// // })); // true

// // console.log(userManager.addUser({
// //   id: 1,
// //   name: "Alex",
// //   isBlocked: false
// // })); // false

// // console.log(userManager.addUser({
// //   id: 5,
// //   name: "",
// //   isBlocked: false
// // })); // false

// // console.log(userManager.removeUser(3)); // true
// // console.log(userManager.removeUser(99)); // false

// // console.log(userManager.blockUser(1)); // true
// // console.log(userManager.blockUser(2)); // false
// // console.log(userManager.blockUser(99)); // false

// // console.log(userManager.users);
// // // [
// // //   { id: 1, name: "Alex", isBlocked: true },
// // //   { id: 2, name: "David", isBlocked: true },
// // //   { id: 4, name: "Max", isBlocked: false }
// // // ]

// // const warehouse = {
// //   products: [
// //     { id: 1, name: "Laptop", quantity: 10 },
// //     { id: 2, name: "Monitor", quantity: 5 },
// //     { id: 3, name: "Keyboard", quantity: 15 }
// //   ],

// //  addProduct(product){
// // const  filterProduct = this.products.find((item)=> item.id === product.id)
// // if (product.name !== "" && product.quantity > 0 && !filterProduct) {
// //   this.products.push(product)
// //   return true;

// // }else{
// //   return false
// // }

// //  },

// // removeProduct(productId){
// // const  filterProduct = this.products.filter((item)=> item.id !== productId)
// // if (this.products.length !== filterProduct.length) {
// //   this.products = filterProduct
// //   return true;
// // } else {
// //   return false;
// // }
// // },
// // updateQuantity(productId, quantity){
// // const  filterProduct = this.products.find((item)=> item.id === productId)
// // if (quantity >= 0 && filterProduct) {
// //   filterProduct.quantity = quantity
// //   return true
// // } else {
// //   return false
// // }
// // }

// // };
// // console.log(warehouse.addProduct({
// //   id: 4,
// //   name: "Mouse",
// //   quantity: 20
// // })); // true

// // console.log(warehouse.addProduct({
// //   id: 1,
// //   name: "Laptop",
// //   quantity: 5
// // })); // false

// // console.log(warehouse.addProduct({
// //   id: 5,
// //   name: "Headphones",
// //   quantity: -3
// // })); // false

// // console.log(warehouse.removeProduct(2)); // true
// // console.log(warehouse.removeProduct(99)); // false

// // console.log(warehouse.updateQuantity(1, 25)); // true
// // console.log(warehouse.updateQuantity(3, 0)); // true
// // console.log(warehouse.updateQuantity(1, -5)); // false
// // console.log(warehouse.updateQuantity(99, 10)); // false

// // console.log(warehouse.products);

// // // [
// // //   { id: 1, name: "Laptop", quantity: 25 },
// // //   { id: 3, name: "Keyboard", quantity: 0 },
// // //   { id: 4, name: "Mouse", quantity: 20 }
// // // ]

// // const playlist = {
// //   songs: [
// //     { id: 1, title: "Blinding Lights", duration: 200, isFavorite: false },
// //     { id: 2, title: "Believer", duration: 204, isFavorite: true },
// //     { id: 3, title: "Counting Stars", duration: 257, isFavorite: false }
// //   ],

// //   addSong(song) {
// // const filterMusic = this.songs.filter((item)=> item.id !== song.id)
// // if (this.songs.length === filterMusic.length && song.title !== "" && song.duration > 0) {
// //   this.songs.push(song)
// //   return true
// // } else {
// //   return false
// // }
// //   },

// //   removeSong(songId) {
// // const filterMusic = this.songs.filter((item)=> item.id !== songId)
// // if (this.songs.length !== filterMusic.length) {
// //   this.songs = filterMusic
// //   return true
// // } else {
// //   return false
// // }
// //   },

// //   toggleFavorite(songId) {
// // const favoriteMusic = this.songs.find((item)=>item.id === songId);
// // if (favoriteMusic) {
// //   favoriteMusic.isFavorite = !favoriteMusic.isFavorite;
// // return true

// // }else {
// //   return false
// // }

// // }
// // }

// // console.log(playlist.addSong({
// //   id: 4,
// //   title: "In The End",
// //   duration: 216,
// //   isFavorite: false
// // })); // true

// // console.log(playlist.addSong({
// //   id: 1,
// //   title: "Blinding Lights",
// //   duration: 200,
// //   isFavorite: false
// // })); // false

// // console.log(playlist.addSong({
// //   id: 5,
// //   title: "Numb",
// //   duration: -10,
// //   isFavorite: false
// // })); // false

// // console.log(playlist.removeSong(3)); // true
// // console.log(playlist.removeSong(99)); // false

// // console.log(playlist.toggleFavorite(1)); // true
// // console.log(playlist.songs[0].isFavorite); // true

// // console.log(playlist.toggleFavorite(1)); // true
// // console.log(playlist.songs[0].isFavorite); // false

// // console.log(playlist.toggleFavorite(99)); // false

// // console.log(playlist.songs);
// // // [
// // //   { id: 1, title: "Blinding Lights", duration: 200, isFavorite: false },
// // //   { id: 2, title: "Believer", duration: 204, isFavorite: true },
// // //   { id: 4, title: "In The End", duration: 216, isFavorite: false }
// // // ]
// /*Task-1*/
// // Дано масив чисел [1, 2, 3, 4, 5]. Створіть новий масив, що містить
// // квадрати кожного елементу вхідного масиву.
// // Очікуваний результат: [1, 4, 9, 16, 25].

// // const numbers = [1, 2, 3, 4, 5];
// // const result = (numbers)=> {

// // return numbers
// // .map((item)=> {
// //   return item * item
// // })

// // }
// // console.log(result(numbers));

// /*Task-2*/
// // Дано масив об'єктів. Створіть новий масив, що містить всі значення
// // з масивів values кожного об'єкту, збережених в одному масиві.
// // Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].

// const data = [
//  { id: 1, values: [1, 2, 3] },
//  { id: 2, values: [4, 5, 6] },
//  { id: 3, values: [7, 8, 9] },
// ];
// const resultArr = data =>  data.flatMap((item)=> item.values)

// console.log(resultArr(data));

// /*Task-3*/
// // Дано масив об'єктів.
// // Перевірте, чи є хоча б один об'єкт з віком менше 20 років.
// // Очікуваний результат: true.

// const people = [
//  { name: 'John', age: 27 },
//  { name: 'Jane', age: 31 },
//  { name: 'Bob', age: 19 },
// ];

// const somePiple = (people) => people.some((item) => item.age < 20)
// console.log(somePiple(people));

// /*Task-4*/
// // Дано масив чисел [2, 4, 6, 8, 10].
// // Перевірте, чи є кожен елемент масиву парним. Очікуваний результат: true.

// // const numbers = [2, 4, 6, 8, 10];
// // const array = (numbers) => numbers.every((item)=> item % 2 === 0)
// // console.log(array(numbers));

// /*Task-5*/
// // Знайдіть перше непарне число

// // const numbers = [2, 1, 6, 8, 9, 10, 12];

// // const Arrays = (numbers) => numbers.find((item)=> item %2 === 0)
// // console.log(Arrays(numbers));

// /*Task-6*/
// // Відсортуйте масив чисел [4, 2, 5, 1, 3]
// // у порядку зростання. Очікуваний результат: [1, 2, 3, 4, 5].

// const numbersArray = [4, 2, 5, 1, 3];
// const mathMax = (numbersArray) => numbersArray.toSorted((a, b )=> a - b)
// console.log(mathMax(numbersArray));

// /*Task-7*/
// // Відсортуйте масив рядків ["banana", "orange", "apple", "pear"]
// //  у порядку алфавіту.
// // Очікуваний результат: ["apple", "banana", "orange", "pear"].

// const stringArray = ['banana', 'orange', 'apple', 'pear'];

// const fruit = (stringArray) => stringArray.toSorted((a, b)=> a.localeCompare(b))
// console.log(fruit(stringArray));

// /*Task-8*/
// //  Відсортуйте масив об'єктів за віком у порядку зростання.
// // Очікуваний результат: [{name: "Bob", age: 19}, {name: "John", age: 27}, {name: "Jane", age: 31}].

// const users = [
//  { name: 'John', age: 27 },
//  { name: 'Jane', age: 31 },
//  { name: 'Bob', age: 19 },
// ];

// const filterUser = (users) => users.toSorted((a, b)=> a.age - b.age)

// console.log(filterUser(users));

// /*Task-9*/
// // Дано масив об'єктів.
// // Створіть новий масив, що містить тільки об'єкти, в яких
// // вік більше 20 років.
// // Очікуваний результат: [{name: "John", age: 27}, {name: "Jane", age: 31}]

// const user = [
//  { name: 'John', age: 27 },
//  { name: 'Jane', age: 31 },
//  { name: 'Bob', age: 19 },
// ]

// const userAge = (user) => user.filter((item)=> item.age >= 20);
// console.log(userAge(user));

// /*Task-10*/
// // Дано масив чисел [1, 2, 3, 4, 5].
// // Застосуйте метод для обчислення суми елементів масиву.

// // const numbers = [1, 2, 3, 4, 5];

// // const sumNumber = (numbers) => numbers.reduce((total, item)=> total + item ,0)
// // console.log(sumNumber(numbers));

// /*Task-11*/
// // Напишіть дві функції
// // letMeSeeYourName(callback) - запитує ім"я користувача через prompt та викликає callback функцію
// // greet(name) - колбек, що приймає ім"я та виводить у консоль рядок "Привіт < name > "
// // Потрібно реалізувати перевірку, що prompt не порожній

// // const  letMeSeeYourName = (callback) => {
// // const yourName = prompt("Як вас звати?")
// // if (yourName !== "" && yourName !== null) {
// // callback(yourName)
// // }
// // };
// // const greet = (name) =>{
// // console.log(`Привіт ${name}`);
// // }
// // letMeSeeYourName(greet)

// /*Task-12*/
// //Дано масив чисел:

// const numbers = [10, 25, 48, 7, 32, 18];
// // //Завдання: Знайдіть найбільше число за допомогою reduce.
// // //Очікуваний результат:
// // //48
// const maxNumber = (numbers) => numbers.reduce((max, item) => Math.max(max, item))
// console.log(maxNumber(numbers));

// /*Task-13*/
// //Підрахунок кількості повторень
// //Дано масив:
// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// // //Завдання: За допомогою reduce підрахуйте, скільки разів кожен фрукт зустрічається в масиві.
// // //Очікуваний результат:
// // //{
// //  // apple: 3,
// //  // banana: 2,
// //  // orange: 1
// // //}
//  const fruitReplace = (fruits) =>{
//   const result = fruits
//   .reduce((total, item)=>{
//     if (total[item]) {
//     total[item] += 1
//     }else{
//     total[item] = 1
//     }
//    return total
//   },{})
//   return result;
//  };
//  console.log(fruitReplace(fruits));

//  /*Task-14*/
// //Згладження вкладеного масиву
// //Дано вкладений масив:

// const nestedArray = [[1, 2], [3, 4], [5, 6]];
// // //Завдання: За допомогою reduce перетворіть вкладений масив у плаский.
// // //Очікуваний результат:
// // //[1, 2, 3, 4, 5, 6]

// const roadArray = (nestedArray) =>{
//   return nestedArray
//   .reduce((total, item)=>{
// return [...total, ...item]
//   },[])
// }
// console.log(roadArray(nestedArray));

/*Task-15*/
// Створи функцію savePassword(password), яка приймає пароль
// та повертає внутрішню функцію.
//
// Внутрішня функція повинна приймати аргумент input
// і перевіряти, чи збігається він зі збереженим паролем.
//
// Якщо паролі збігаються — повернути true,
// якщо ні — повернути false.
//
// Використай замикання (Closure).

// Приклад використання:
// const checkPassword = savePassword("qwerty");

// console.log(checkPassword("qwerty")); // true
// console.log(checkPassword("12345"));  // false

// const savePassword = (password) =>{
//   return (input) => {
//     if (input === password) {
//       return true
//     } else {
//       return false
//     }
//   }
// }

// const checkPassword = savePassword("qwerty");

// console.log(checkPassword("qwerty")); // true
// console.log(checkPassword("12345"));  // false

// Створи функцію createMultiplier(multiplier),
// яка приймає множник та повертає внутрішню функцію.
//
// Внутрішня функція приймає число
// та множить його на збережений множник.
//
// Приклад використання:
// const double = createMultiplier(2);
// const triple = createMultiplier(3);

// console.log(double(10)); // 20
// console.log(triple(10)); // 30

// const  createMultiplier = (multiplier) =>{
// return (num) => num * multiplier
// };

// const double = createMultiplier(2);
// const triple = createMultiplier(3);
// console.log(double(10)); // 20
// console.log(triple(10)); // 30

const form = document.querySelector(".registration-form");
const errorsmes = document.querySelector(".username-error");
const errorPassword = document.querySelector(".password-error");
const errorConfirm = document.querySelector(".confirm-error");
const errorAgreement = document.querySelector(".agreement-error");
const errorEmail = document.querySelector(".email-error");

const styleErrorName = document.querySelector("#username");
const styleErrorEmail = document.querySelector("#email");
const styleErrorPassword = document.querySelector("#password");
const styleErrorConfirm = document.querySelector("#confirm-password");
const styleErrorAgreement = document.querySelector("#checkbox");

const userList = document.querySelector(".users-list");

const usersCount = document.querySelector(".users-count");
const emptyMessage = document.querySelector(".empty-message");

const successMessage = document.querySelector(".success-message")
const STORAGE_KEY = "registered-users";

const setUser = (arr) =>{
localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
}

const getUser = () =>{
const getValue = localStorage.getItem(STORAGE_KEY) ?? "[]"
const json =  JSON.parse(getValue)
return json
}

const users = getUser();

const formSubmit = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.username = data.username.trim();
  data.email = data.email.toLocaleLowerCase().trim();
  data.agreement = Boolean(data.agreement);
  const errorsMessage = validateUser(data);
  renderFieldError(errorsmes, errorsMessage.username, styleErrorName);
  renderFieldError(errorPassword, errorsMessage.password, styleErrorPassword);
  renderFieldError(
    errorConfirm,
    errorsMessage.confirmPassword,
    styleErrorConfirm,
  );
  renderFieldError(
    errorAgreement,
    errorsMessage.agreement,
    styleErrorAgreement,
  );
  renderFieldError(errorEmail, errorsMessage.email, styleErrorEmail);

 if (Object.keys(errorsMessage).length === 0) {
    users.push({
        username: data.username,
    email: data.email 
    })
    renderNewUsers(users)
    updateUsersCount(users)
    successMessage.textContent = "Користувача успішно зареєстровано!"
  event.currentTarget.reset();
  setUser(users)
 
}else{
  successMessage.textContent = ""
}

  console.log(users);
  
};
form.addEventListener("submit", formSubmit);

const validateUser = (obj) => {
  const errors = {};

  if (obj.username.length <= 1) {
    errors.username = "Ім’я має містити щонайменше 2 символи!";
  }
  if (obj.password.length < 8) {
    errors.password = "Пароль має містити щонайменше 8 символів!";
  }

  if (obj.password !== obj.confirmPassword || obj.confirmPassword === "") {
    errors.confirmPassword = "Паролі мають збігатися!";
  }
  if (obj.agreement === false) {
    errors.agreement = "Необхідно погодитися з умовами реєстрації!";
  }
  if (!validateEmail(obj.email)) {
    errors.email = "Введіть коректну електронну адресу!";
  }
  if (users.some((item)=> item.email === obj.email)) {
    errors.email = "Користувач із такою електронною адресою вже зареєстрований!"
  }
 
  return errors;
};

const validateEmail = (email) => {
  const splitEmail = email.split("@");
  if (splitEmail.length !== 2 || splitEmail[0] === "" || splitEmail[1] === "")
    return false;

  const splitPoint = splitEmail[1].split(".");
  if (splitPoint.length < 2 || splitPoint.includes("")) return false;

  if (email.includes(" ")) return false;

  return true;
};

const renderFieldError = (domElement, textErrors, styleError) => {
  if (!textErrors) {
    domElement.textContent = "";
    styleError.classList.remove("is-invalid");
  } else {
    domElement.textContent = textErrors;
    styleError.classList.add("is-invalid");
  }
};


const renderNewUsers = () =>{
  const newUsers = users.map((item)=>`
  <li class="user-item">
  <div class="user-avatar">${item.username.slice(0,1)}</div>
  <div class="user-info">
    <span class="user-name">${item.username}</span>
    <span class="user-email">${item.email}</span>
  </div>
</li>
  `).join("")
  userList.innerHTML = newUsers;
  return newUsers
}

const updateUsersCount = (arr) => {
if (arr.length === 0) {

  emptyMessage.textContent = "No registered users yet"
} else {
  emptyMessage.textContent = ""
}
usersCount.textContent = arr.length

}
renderNewUsers()
updateUsersCount(users)


