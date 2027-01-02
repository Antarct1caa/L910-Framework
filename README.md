# L910-Framework

Запуск: `npm i` и `npm start`. Веб-страница: http://localhost:3000

Во всех сущностях есть id (number) и поля перечисленных типов. Date хранится строкой.

| Вариант | Маршрут | string | number | boolean | Date | Array |
|---|---|---|---|---|---|---|
| 5. Библиотека | /library/books | title | pages | available | publishedAt | genres |
| 5. Библиотека | /library/readers | name | age | active | registeredAt | favoriteBooks |
| 10. Цирк | /circus/performers | name | age | active | hiredAt | skills |
| 10. Цирк | /circus/shows | title | price | soldOut | date | acts |
| 15. Аптека | /pharmacy/medicines | title | price | prescription | expiresAt | ingredients |
| 15. Аптека | /pharmacy/customers | name | bonus | active | registeredAt | purchases |
| 21. Электротехника | /electrical/devices | name | voltage | working | producedAt | parts |
| 21. Электротехника | /electrical/electricians | name | experience | certified | hiredAt | skills |

## Роутинг

Для каждого маршрута из таблицы:

- `GET /маршрут` список
- `GET /маршрут/:id` одна запись
- `POST /маршрут` создать
- `PUT /маршрут/:id` заменить
- `PATCH /маршрут/:id` числа прибавляются, массивы дополняются, revision растёт
- `DELETE /маршрут/:id` удалить
