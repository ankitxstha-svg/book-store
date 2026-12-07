document.addEventListener("DOMContentLoaded", () => {
    // clicking a book card opens its detail page
    document.querySelectorAll(".book").forEach(book => {
        book.addEventListener("click", () => {
            window.location.href = `/book/${book.dataset.id}`;
        });
    });
});
