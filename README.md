# URL Shortener

A simple URL shortener built with Node.js, Express, MongoDB, and Mongoose.

## Features

- Create a short URL from a long URL
- Store URL data in MongoDB
- Redirect users using the generated short ID
- Track visit history with timestamps

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- shortid
- Nodemon

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/your-repository-name.git
```

Go to the project folder:

```bash
cd your-repository-name
```

Install dependencies:

```bash
npm install
```

## Usage

Start MongoDB on your system.

Then run the server:

```bash
npm start
```

Server will start at:

```txt
http://localhost:8000
```

## API Endpoints

### Create Short URL

```txt
POST /url
```

Request body:

```json
{
  "url": "https://example.com"
}
```

Response:

```json
{
  "id": "shortId"
}
```

### Redirect Short URL

```txt
GET /:shortId
```

Example:

```txt
http://localhost:8000/abc123
```

This redirects to the original URL.

## Project Structure

```txt
.
|-- connect.js
|-- index.js
|-- controllers
|   `-- url.js
|-- models
|   `-- url.js
|-- routes
|   `-- url.js
|-- package.json
`-- README.md
```

## Author

Created by krishna rajbhar.
