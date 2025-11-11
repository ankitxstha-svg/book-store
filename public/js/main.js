document.addEventListener("DOMContentLoaded", ()=>{

    const titleInput = document.getElementById("title");
    const coverPreview = document.getElementById("cover-preview");
    const coverPreviewInput = document.getElementById("cover-preview-input");

    const stars = document.querySelectorAll('.star');
    const ratingValue = document.getElementById('rating');

    
    document.addEventListener("click", (e)=>{
        const book = e.target.closest(".book");

        const title = book.querySelector('h3').dataset.title;
        const cover = book.querySelector('img').dataset.cover;

        titleInput.value = title;
        coverPreview.src = cover;
        coverPreviewInput.value = cover
        coverPreview.style.display = "block";

        document.querySelector("form").scrollIntoView({behavior: "smooth"});
    });
   

    stars.forEach(star =>{
        star.addEventListener('click', ()=>{
            const value = parseInt(star.getAttribute('data-value'));

            ratingValue.value = value;

            stars.forEach(s => {
                s.classList.toggle('checked', parseInt(s.getAttribute('data-value')) <= value)
            });

        });
    });

});