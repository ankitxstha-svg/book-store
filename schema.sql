-- Run this once to create the table the app uses.
-- Local:  psql -U postgres -d bookstore -f schema.sql
-- Neon:   paste it into the Neon SQL Editor and run it.

CREATE TABLE IF NOT EXISTS book (
  id      SERIAL PRIMARY KEY,
  title   VARCHAR(255) NOT NULL,
  cover   TEXT,                                   -- cover image URL from Open Library
  summary TEXT,
  rating  INTEGER CHECK (rating BETWEEN 1 AND 5),
  date    DATE DEFAULT CURRENT_DATE,              -- date the book was added
  notes   TEXT
);

-- Optional sample data so the home page isn't empty in a demo
INSERT INTO book (title, cover, summary, rating, date, notes)
SELECT 'Atomic Habits',
       'https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg',
       'How small daily habits add up to big results over time.',
       5, CURRENT_DATE,
       'Favourite idea: make good habits obvious, attractive, easy and satisfying.'
WHERE NOT EXISTS (SELECT 1 FROM book);
