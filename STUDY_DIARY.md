# Study Diary: Event Planner Backend

## Design Decisions
I decided to use a modular structure (separating controllers, routes, and models) to keep the code organized and `server.js` clean.
- **Mongoose**: I used Mongoose schemas for `User` and `Event` to ensure data consistency, even though MongoDB is NoSQL.
- **Joi**: I implemented Joi validation inside the controllers. This seemed like the most straightforward place to check data before processing it.

## Challenges & Solutions
1.  **RBAC Middleware Order**: I initially wondered if I should combine authentication and role checking. **Solution**: I separated them into `authenticateToken` (checks *who* you are) and `requireAdmin` (checks *what* you can do). This makes the code reusable. Crucially, `authenticateToken` MUST run before `requireAdmin` so `req.user` is populated.
2.  **Search Logic**: Added a simple regex search in `getAllEvents`. This allows partial matching for locations (e.g., "Helsinki" matches "Greater Helsinki") without complex queries.
3.  **Security**: Storing passwords in plain text is a security risk. Used `bcrypt` for one-way hashing.
4.  **Browser vs POST Confusion**: I initially tried to test `POST` routes (like /register) in the browser URL bar and got "Cannot GET". **Solution**: I learned that browsers only do `GET` requests by default. I used VS Code's REST Client (or Postman) to test `POST`, `PUT`, and `DELETE` methods.

## Real-Time Feature
I learned that integrating a WebSocket server (like for a chat feature) requires attaching it to the raw HTTP server, not just the Express app. I added comments in `server.js` to indicate exactly where this integration should happen.
