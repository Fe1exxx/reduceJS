// const staff = [
//     {
//         id: 1,
//         name: "John Doe",
//         salary: 1000,
//     },
//     {
//         id: 2,
//         name: "Sara Smith",
//         salary: 900,
//     },
//     {
//         id: 3,
//         name: "Elton John",
//         salary: 1100,
//     },
//     {
//         id: 4,
//         name: "Rayan Gosling",
//         salary: 1000,
//     },
// ];

// const budget = staff.reduce((acc, user) => {
//     return acc + user.salary;
// }, 0);

// console.log(budget);

// const budgetForSmallPersonal = staff.reduce((acc, user) => {
//     if (user.salary >= 1000) {
//         return acc + user.salary;
//     }
//     return acc;
// }, 0);


// console.log(budgetForSmallPersonal);


// const salar = staff.reduce((acc, user) => {
//     return [...acc, user.salary]
// }, []);

// console.log(salar);





// Дана коллекция товаров в корзине order. У каждого товара есть цена price и количество quantity.

//Подсчитайте общую стоимость товаров в корзине и сохраните значение в переменной totalPrice.

const order = [
    {
        id: 1,
        name: 'Лопата',
        price: 1000,
        quantity: 1,
    },
    {
        id: 2,
        name: 'Удочка',
        price: 1200,
        quantity: 2,
    },
    {
        id: 3,
        name: 'Ведро',
        price: 500,
        quantity: 3,
    },
    {
        id: 4,
        name: 'Мороженое',
        price: 100,
        quantity: 8,
    },
];

const totalPrice = order.reduce((callback, sum) => {
    return callback += sum.price;
}, 0)

console.log(totalPrice);