import { crud } from '../crud.js';

    export default (app) => {
        crud(app, '/circus/performers', new URL('./performers.json', import.meta.url), {
            name: 'string',
            age: 'number',
            active: 'boolean',
            hiredAt: 'date',
            skills: 'array',
        });
        crud(app, '/circus/shows', new URL('./shows.json', import.meta.url), {
            title: 'string',
            price: 'number',
            soldOut: 'boolean',
            date: 'date',
            acts: 'array',
        });
    };