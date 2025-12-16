# Technical Q&A

### 1. How would you deploy this kind of app?
For a simple Node.js/SQLite app like this, I would containerize it using Docker (as we have done) and deploy it to a platform like **Render**, **Railway**, or **DigitalOcean App Platform**. These platforms handle SSL, scaling, and deployment from Git automatically. If high availability were needed, I would migrate from SQLite to a managed PostgreSQL instance to allow multiple server instances to share the same data.

### 2. How would you handle caching of frequent API responses?
To reduce database load for frequent queries (like listing all bookings), I would implement an in-memory cache using **Redis** or a library like `node-cache`.
- **Strategy**: Cache-Aside. Check the cache first; if missing, query the DB and store the result with a TTL (Time To Live).
- **Invalidation**: When a new booking is created (`POST`), I would clear the relevant cache keys so the list updates immediately.
- **Client-Side**: Use HTTP Cache-Control headers (`ETag`, `Cache-Control: public, max-age=60`) to let the browser cache static requests.

### 3. If you had more time, what strategies would you think about when building an API?
- **Validation & Type Safety**: Use libraries like **Zod** or **Joi** for strict runtime validation, and **TypeScript** for compile-time safety.
- **Documentation**: Auto-generate **Swagger/OpenAPI** documentation so other developers can easily test and understand the endpoints.
- **Standardization**: Implement consistent error handling (RFC 7807 Problem Details), proper HTTP status codes, and pagination for large lists.
- **Versioning**: Prefix routes with `/api/v1` to allow for future breaking changes without disrupting existing clients.
