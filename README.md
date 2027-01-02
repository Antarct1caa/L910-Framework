# L910-Framework

Запуск: `npm i` и `npm start`.

## Вариант 5. Библиотека

- Книги (`variants/library/books.json`): id, title, pages, available, publishedAt, genres .
- Читатели (`variants/library/readers.json`): id, name, age, active, registeredAt, favoriteBooks.

## Роутинг

Маршруты одинаковые для `/library/books` и `/library/readers`:

- `GET /` список
- `GET /:id` одна запись
- `POST /` создать 
- `PUT /:id` заменить
- `PATCH /:id` числа прибавляются, массивы дополняются, revision растёт
- `DELETE /:id` удалить
- 
## Вариант 15. Аптека

- Лекарства (`variants/pharmacy/medicines.json`): id, title , price , prescription , expiresAt, ingredients .
- Покупатели (`variants/pharmacy/customers.json`): id, name , bonus , active , registeredAt , purchases .

Маршруты `/pharmacy/medicines` и `/pharmacy/customers`

## Цирк

- Артисты (`variants/circus/performers.json`): id, name, age, active, hiredAt, skills.
- Представления (`variants/circus/shows.json`): id, title, price, soldOut, date, acts.

Для `/circus/performers` и `/circus/shows`.
