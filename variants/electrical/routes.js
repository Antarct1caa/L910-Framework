import { crud } from '../crud.js';

export default (app) => {
    crud(app, '/electrical/devices', new URL('./devices.json', import.meta.url), {
        name: 'string',
        voltage: 'number',
        working: 'boolean',
        producedAt: 'date',
        parts: 'array',
    });
    crud(app, '/electrical/electricians', new URL('./electricians.json', import.meta.url), {
        name: 'string',
        experience: 'number',
        certified: 'boolean',
        hiredAt: 'date',
        skills: 'array',
    });
};