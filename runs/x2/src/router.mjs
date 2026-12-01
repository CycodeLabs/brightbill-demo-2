export function createRouter() {
  const routes = new Map();
  return {
    get(path, ...handlers) { routes.set('GET ' + path, handlers); },
    async handle(req, res) {
      const handlers = routes.get(req.method + ' ' + req.path);
      if (!handlers) return res.status(404).json({ error: 'Route not found' });
      let index = 0;
      const next = async () => {
        const handler = handlers[index++];
        if (handler && !res.writableEnded) return handler(req, res, next);
      };
      return next();
    },
  };
}

export function addResponseHelpers(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.type = (type) => { res.setHeader('Content-Type', type + '; charset=utf-8'); return res; };
  res.send = (body) => { res.end(String(body)); return res; };
  res.json = (value) => { res.type('application/json'); res.end(JSON.stringify(value)); return res; };
  return res;
}
