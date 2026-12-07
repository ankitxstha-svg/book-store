document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".book-form");
    const titleInput = document.getElementById("title");
    const coverPreview = document.getElementById("cover-preview");
    const coverPreviewInput = document.getElementById("cover-preview-input");
    const dateInput = document.getElementById("date");
    const stars = document.querySelectorAll(".star");
    const ratingValue = document.getElementById("rating");
    const formError = document.getElementById("form-error");

    // default the date to today (local time)
    const now = new Date();
    dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

    // clicking a search result fills the form with its title and cover
    document.querySelectorAll(".book").forEach(book => {
        book.addEventListener("click", () => {
            titleInput.value = book.querySelector("h3").dataset.title;
            const cover = book.querySelector("img").dataset.cover;
            coverPreview.src = cover;
            coverPreviewInput.value = cover.startsWith("http") ? cover : "";
            coverPreview.style.display = "block";
            document.querySelectorAll(".book").forEach(b => b.classList.remove("selected"));
            book.classList.add("selected");
            form.scrollIntoView({ behavior: "smooth" });
        });
    });

    // clicking a star sets the rating 1-5
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const value = parseInt(star.dataset.value);
            ratingValue.value = value;
            stars.forEach(s => s.classList.toggle("checked", parseInt(s.dataset.value) <= value));
        });
    });

    // check the form before sending it
    form.addEventListener("submit", (e) => {
        if (!titleInput.value) {
            e.preventDefault();
            formError.textContent = "Please click a book above to select it.";
        } else if (!ratingValue.value) {
            e.preventDefault();
            formError.textContent = "Please choose a rating (click the stars).";
        }
    });
});
