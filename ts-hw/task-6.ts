/*
    Обов'язкові та необов'язкові поля:
    Є інтерфейс User з ключами:
    name (string), age (number), email (string)
    
    Задача:
    a) Створити тип FullUser, де всі поля обов'язкові.
    b) Створити тип PartialUser, де всі поля необов'язкові.
*/

interface User {
    name: string;
    age: number;
    email: string;
}

// a) усі поля обов'язкові
type FullUser = Required<User>;

// b) усі поля необов'язкові
type PartialUser = Partial<User>;

const fullUser: FullUser = {
    name: "Пірожак Олександр",
    age: 20,
    email: "oleksandr@example.com"
};

const partialUser: PartialUser = {
    name: "Пірожак Олександр"
};
