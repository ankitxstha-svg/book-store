# Book Notes – Personal Book Library

A full-stack web app for keeping track of books I've read. Search any book through the **Open Library API**, pick its cover, give it a star rating, and save a summary and personal notes. Everything is stored in **PostgreSQL** and can be sorted, edited and deleted.

**Live demo:** https://book-store-nwo7.onrender.com (free hosting: the first visit can take up to a minute to wake up)

<!-- Add screenshots: create a /screenshots folder, then uncomment
![Home page](screenshots/home.png)
![Search results](screenshots/search.png)
-->

## Features
- **Search** books by title using the Open Library API (with covers)
- **Create:** save a book with a 1–5 star rating, date, summary and notes
- **Read:** list all books and open a detail page for each one
- **Update:** edit the summary or notes in place (fetch request, no page reload)
- **Delete:** remove a book
- **Sort** the list by title, date, rating or ID
- Safe SQL: parameterised queries, plus an allow-list for sort and edit column names to prevent SQL injection
- Database settings kept in environment variables (`.env`)

## Tech stack
Node.js · Express · EJS · PostgreSQL (`pg`) · Axios · Open Library API · Bootstrap · vanilla JavaScript

## Run it locally
Requirements: Node.js 18+ and PostgreSQL.

```bash
git clone https://github.com/ankitxstha-svg/book-store.git
cd book-store
npm install

# 1. Create the database and table (includes one sample book)
createdb -U postgres bookstore
psql -U postgres -d bookstore -f schema.sql

# 2. Create your .env file and fill in your Postgres password
cp .env.example .env

# 3. Start the app
npm start
```
Open http://localhost:3000

## Deploy (free)
1. **Database:** create a project on [Neon](https://neon.tech), run `schema.sql` in its SQL Editor and copy the connection string.
2. **App:** on [Render](https://render.com) create a *Web Service* from this repo.
   - Build command: `npm install`  ·  Start command: `npm start`
   - Environment variable: `DATABASE_URL` = your Neon connection string

## Routes
| Method | Route | What it does |
|---|---|---|
| GET | `/?sort=title` | List books, sorted |
| GET | `/search?query=dune` | Search Open Library |
| POST | `/submit` | Save a new book |
| GET | `/book/:id` | Book detail page |
| POST | `/update/:id` | Update summary or notes |
| DELETE | `/delete/:id` | Delete a book |

## What I'd add next
- User accounts so each person has their own library
- Pagination and search within my saved books
- Automated tests with Jest and Supertest
