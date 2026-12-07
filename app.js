import express from 'express';
import pool from './db.js';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });


const app = express();
const port = process.env.PORT || 3000;

// Only these column names may be used in SQL that can't take a $1 parameter
// (ORDER BY and SET column). This blocks SQL injection through ?sort= or the update form.
const SORTABLE_COLUMNS = ["id", "title", "date", "rating"];
const EDITABLE_COLUMNS = ["summary", "notes"];

app.set('view engine', 'ejs');
app.set('views', './views'); 
app.use(express.static('public'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",async (req, res)=>{

    const sort = SORTABLE_COLUMNS.includes(req.query.sort) ? req.query.sort : "id";

    res.locals.sort = sort;
    try {
        const result = await pool.query(`SELECT * FROM book ORDER BY ${sort} ASC`);
        res.render("index.ejs", {
            books: result.rows,

        });
    } catch (error) {
        console.log(error);
        res.status(500).send("internal server error");
    }
})

app.get("/book/:id", async (req, res)=>{
    const id = parseInt(req.params.id);

    try {
        const result = await pool.query("SELECT * FROM book WHERE id = ($1);",[id]);
        if (result.rowCount === 0) {
            return res.status(404).send("Book not found");
        }
        res.render("book.ejs",{book: result.rows[0]});
    } catch (error) {
        console.log(error);
        res.status(500).send("internal server error");
    }
})

app.get("/search", async(req,res)=>{
    try {
        const query = (req.query.query || "").trim();
        if (!query) {
            return res.redirect("/");
        }
        const response = await axios.get(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`);    

        if(!response.data.docs || response.data.docs.length === 0){
            return res.status(404).send("No books found. <a href='/'>Go back</a>");
        }

        const books = response.data.docs.slice(0,10).map(book => ({
            title: book.title,
            cover: parseInt(book.cover_i)
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : null
        }));

        res.render("result.ejs", {books});
    } catch (error) {
        console.log(error);
        res.status(500).send("Server error");
    }
});

app.post("/submit", async (req, res)=>{
    try {
        const title = (req.body.title || "").trim();
        const coverPreview = req.body['cover-preview-input'] || null;
        const summary = req.body.summary || "";
        const rating = parseInt(req.body.rating);
        const date = req.body.date || new Date().toISOString().slice(0, 10);
        const notes = req.body.notes || "";

        // check the input before saving, so bad data gets a clear message instead of a database error
        if (!title) {
            return res.status(400).send("Please select a book first. <a href='javascript:history.back()'>Go back</a>");
        }
        if (!(rating >= 1 && rating <= 5)) {
            return res.status(400).send("Please choose a rating from 1 to 5. <a href='javascript:history.back()'>Go back</a>");
        }

        const result = await pool.query("insert into book (title, cover, summary, rating, date, notes) VALUES ($1,$2,$3,$4,$5,$6);",[title,coverPreview,summary,rating, date,notes]);

        if(result.rowCount > 0){
            res.redirect("/")
        }else{
            res.status(400).send("failed to insert the book");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("server error");
    } 
});

app.post("/update/:id", async (req, res)=>{
    try {
        const bookID = parseInt(req.params.id);
        const updateParagraph = req.body.updateParagraph ?? "";
        const column = req.body.column;

        if (!EDITABLE_COLUMNS.includes(column)) {
            return res.status(400).send("invalid column");
        }

        const result = await pool.query(`UPDATE book SET ${column} = $1 WHERE id = $2;`, [updateParagraph,bookID]);

        if(result.rowCount > 0){
            res.status(200).send("everythings ok");
        }else{
            res.status(404).send("book not found");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("internal server error");
    }
})

app.delete("/delete/:id", async (req, res)=>{
    try {
        const id = parseInt(req.params.id);
        const result = await pool.query('DELETE FROM book WHERE id = $1;',[id]);

        if(result.rowCount > 0){
            res.status(200).send("everythings ok");
        }else{
            res.status(500).send("internal server error");
        }
        
    } catch (error) {   
        console.log(error);
        res.status(500).send("internal server error");
    }
})

app.listen(port, ()=>{
  console.log(`Server is running on http://localhost:${port}`);
})