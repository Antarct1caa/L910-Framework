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
