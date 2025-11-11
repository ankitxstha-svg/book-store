document.addEventListener("DOMContentLoaded", ()=>{
    
    const books = document.querySelectorAll(".book");

    books.forEach(book => {
        book.addEventListener("click", ()=>{
            const id = book.querySelector('h3').dataset.id;
            window.location.href = `/book/${id}`;

        })
    });


});