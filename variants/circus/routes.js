import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { HttpError } from '../../framework/index.js';

function crud(app, path, file) {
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
}

export default (app) => {
    crud(app, '/circus/performers', new URL('./performers.json', import.meta.url));
};