import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { HttpError } from '../../framework/index.js';

const checks = {
    string: (v) => typeof v === 'string' && v.trim() !== '',
    number: (v) => Number.isFinite(v),
    boolean: (v) => typeof v === 'boolean',
    date: (v) => typeof v === 'string' && !Number.isNaN(Date.parse(v)),
    array: (v) => Array.isArray(v) && v.every((x) => typeof x === 'string'),
};

function validate(body, schema, partial) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        throw new HttpError(400, 'Тело запроса должно быть JSON-объектом');
    }
    const keys = Object.keys(body);
    const unknown = keys.find((key) => !Object.hasOwn(schema, key));
    if (unknown) throw new HttpError(400, `Неизвестное поле: ${unknown}`);
    if (keys.length === 0) throw new HttpError(400, 'Тело запроса пустое');

    for (const [key, type] of Object.entries(schema)) {
        if (partial && !Object.hasOwn(body, key)) continue;
        if (!checks[type](body[key])) {
            throw new HttpError(400, `Поле ${key} должно иметь тип ${type}`);
        }
    }
}
function crud(app, path, file, schema) {
    const load = () => JSON.parse(readFileSync(file, 'utf8'));
    const save = (items) => {
        const temp = new URL(`${file.href}.tmp`);
        writeFileSync(temp, JSON.stringify(items, null, 2));
        renameSync(temp, file);
    };

    const findIndex = (items, id) => {
        const index = items.findIndex((item) => String(item.id) === id);
        if (index === -1) throw new HttpError(404, `Запись с id ${id} не найдена`);
        return index;
    };

    app.get(path, (req, res) => res.json(load()));

    app.get(`${path}/:id`, (req, res) => {
        const items = load();
        res.json(items[findIndex(items, req.params.id)]);
    });
    app.delete(`${path}/:id`, (req, res) => {
        const items = load();
        const [removed] = items.splice(findIndex(items, req.params.id), 1);
        save(items);
        res.json(removed);
    });
    app.post(path, (req, res) => {
        validate(req.body, schema);
        const items = load();
        const id = Math.max(0, ...items.map((item) => item.id)) + 1;
        const item = { id, ...req.body };
        save([...items, item]);
        res.status(201).json(item);
    });

    app.put(`${path}/:id`, (req, res) => {
        const items = load();
        const index = findIndex(items, req.params.id);
        validate(req.body, schema);
        items[index] = { id: items[index].id, ...req.body };
        save(items);
        res.json(items[index]);
    });
    app.patch(`${path}/:id`, (req, res) => {
        const items = load();
        const index = findIndex(items, req.params.id);
        validate(req.body, schema, true);

        const item = { ...items[index] };
        for (const [key, value] of Object.entries(req.body)) {
            if (schema[key] === 'number') item[key] += value;
            else if (schema[key] === 'array') item[key] = [...item[key], ...value];
            else item[key] = value;
        }
        item.revision = (item.revision ?? 0) + 1;

        items[index] = item;
        save(items);
        res.json(item);
    });
}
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