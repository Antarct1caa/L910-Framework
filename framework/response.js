export function extendResponse(res) {
  res.status = (code) => {
    if (!Number.isInteger(code) || code < 100 || code > 999) {
      throw new TypeError(`Некорректный статус: ${code}`);
    }
    res.statusCode = code;
    return res;
  };

  res.send = (body = '') => {
    if (Buffer.isBuffer(body)) return end(res, body, 'application/octet-stream');
    if (typeof body === 'string') return end(res, body, 'text/plain; charset=utf-8');
    return res.json(body);
  };

  res.json = (data) => {
    const text = JSON.stringify(data) ?? 'null';
    return end(res, text, 'application/json; charset=utf-8');
  };
}

function end(res, body, type) {
  if (!res.hasHeader('Content-Type')) res.setHeader('Content-Type', type);
  res.setHeader('Content-Length', Buffer.byteLength(body));
  res.end(body);
  return res;
}
