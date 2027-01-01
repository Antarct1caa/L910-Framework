import { crud } from '../crud.js';

export default (app) => {
    crud(app, '/pharmacy/medicines', new URL('./medicines.json', import.meta.url), {
        title: 'string',
        price: 'number',
        prescription: 'boolean',
        expiresAt: 'date',
        ingredients: 'array',
    });
    crud(app, '/pharmacy/customers', new URL('./customers.json', import.meta.url), {
        name: 'string',
        bonus: 'number',
        active: 'boolean',
        registeredAt: 'date',
        purchases: 'array',
    });
};