import { crud } from '../crud.js';

export default (app) => {
    crud(app, '/library/books', new URL('./books.json', import.meta.url), {
        title: 'string',
        pages: 'number',
        available: 'boolean',
        publishedAt: 'date',
        genres: 'array',
    });
    crud(app, '/library/readers', new URL('./readers.json', import.meta.url), {
        name: 'string',
        age: 'number',
        active: 'boolean',
        registeredAt: 'date',
        favoriteBooks: 'array',
    });
};