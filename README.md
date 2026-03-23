# Expresso

A lightweight Express.js clone built from scratch using only Node.js built-in modules.

## Features

- Routing with support for GET, POST, PUT, DELETE methods
- Route parameters (e.g., `/users/:id`)
- Query string parsing
- Middleware support
- JSON body parsing middleware
- Response helpers (`json`, `send`, `status`, `redirect`, `sendStatus`, `set`)

## Installation

```bash
npm install
```

## Usage

```typescript
import expresso from './src/index.js';

const app = expresso();

// Use built-in JSON middleware
app.use(expresso.json());

// Custom middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next?.();
});

// Routes
app.get('/users', (req, res) => {
    res.json([{ id: 1, name: 'John' }]);
});

app.get('/users/:id', (req, res) => {
    res.json({ id: req.params.id });
});

app.post('/users', (req, res) => {
    console.log(req.body);
    res.status(201).json({ created: true });
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

## API

### Application

- `app.use(middleware)` - Register a middleware function
- `app.get(path, handler)` - Register a GET route
- `app.post(path, handler)` - Register a POST route
- `app.put(path, handler)` - Register a PUT route
- `app.delete(path, handler)` - Register a DELETE route
- `app.listen(port, callback)` - Start the server

### Request

- `req.path` - The URL path
- `req.query` - Parsed query string parameters
- `req.params` - Route parameters
- `req.body` - Request body (requires `expresso.json()` middleware)

### Response

- `res.status(code)` - Set the status code (chainable)
- `res.json(obj)` - Send a JSON response
- `res.send(data)` - Send a response (auto-detects content type)
- `res.sendStatus(code)` - Send status code with default message
- `res.set(field, value)` - Set response header
- `res.redirect([status], url)` - Redirect to a URL

## Development

```bash
# Run in development mode
npm run dev

# Build
npm run build

# Run built version
npm start
```

## License

MIT
