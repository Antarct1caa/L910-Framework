// '/medicines/:id' -> ['medicines', ':id']
const split = (path) => path.split('/').filter(Boolean);

export class Router {
  routes = [];

  add(method, path, handlers) {
    this.routes.push({ method, segments: split(path), handlers });
  }

  // Первый подходящий маршрут в порядке регистрации или null
  find(method, pathname) {
    const parts = split(pathname);

    for (const route of this.routes) {
      if (route.method !== method) continue;

      const params = matchSegments(route.segments, parts);
      if (params) return { handlers: route.handlers, params };
    }

    return null;
  }
}

// Возвращает объект параметров, если путь подошёл под шаблон, иначе null
function matchSegments(segments, parts) {
  if (segments.length !== parts.length) return null;

  const params = [];

  for (let i = 0; i < segments.length; i++) {
    if (segments[i].startsWith(':')) {
      params.push([segments[i].slice(1), decodeURIComponent(parts[i])]);
    } else if (segments[i] !== parts[i]) {
      return null;
    }
  }

  return Object.fromEntries(params);
}
