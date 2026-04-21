```markdown
# CRUD Users REST API

This project is a simple REST API built with Node.js, Express, and Mongoose for performing CRUD (Create, Read, Update, Delete) operations on users in a MongoDB database.

## Features

- **GET /users**: Retrieve all users from the database.
- **POST /users**: Add a new user to the database.
- **PUT /users/:id**: Update an existing user by ID.
- **DELETE /users/:id**: Delete a user by ID.

## Technologies Used

- **Node.js**: JavaScript runtime for server-side development.
- **Express.js**: Web framework for building the API.
- **Mongoose**: ODM for MongoDB to manage data models and interactions.
- **MongoDB**: NoSQL database for storing user data (can be local or MongoDB Atlas).
- **dotenv**: For managing environment variables.

## Folder Structure

```
project-root/
├── config/
│   └── .env
├── models/
│   └── User.js
└── server.js
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables in `config/.env`:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/your-database-name  # or your MongoDB Atlas URI
   ```

4. Start the server:
   ```
   node server.js
   ```

The server will run on `http://localhost:3000` (or the port specified in `.env`).

## Usage

Use Postman or any API client to test the endpoints:

- **GET /users**: Fetch all users.
- **POST /users**: Send JSON body with user data (e.g., `{ "name": "John Doe", "email": "john@example.com" }`).
- **PUT /users/:id**: Send JSON body with updated user data and specify the user ID in the URL.
- **DELETE /users/:id**: Specify the user ID in the URL to delete the user.

## User Model

The `User.js` file defines a Mongoose schema with fields like `name` and `email`. You can extend it as needed.

## Contributing

Feel free to fork and contribute to this project.

## License

This project is licensed under the MIT License.
```