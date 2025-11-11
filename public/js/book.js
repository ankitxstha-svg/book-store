document.addEventListener("DOMContentLoaded", ()=>{

    const editBtns = document.querySelectorAll("#edit-summary-button, #edit-notes-button");

    const updateBtns = document.querySelectorAll('#update-button-summary, #update-button-notes');

    const deleteBtn = document.getElementById("delete-btn");

    const editSummary = document.getElementById('edit-summary');
    const updateSummary = document.getElementById('update-summary');


    const editNotes = document.getElementById('edit-notes');
    const updateNotes = document.getElementById('update-notes');

    editBtns.forEach((editBtn) => {

        editBtn.addEventListener("click", (e)=>{
            if(e.target.closest("#edit-summary")){
                console.log("edit button summary was clicked");

                editSummary.classList.add('hide');
                updateSummary.classList.remove('hide');
            }else if(e.target.closest("#edit-notes")){
                console.log("edit button notes was clicked");

                editNotes.classList.add('hide');
                updateNotes.classList.remove('hide');

            }else{
                console.log(e.target);
            }

        });

    });

    updateBtns.forEach((updateBtn)=>{

        updateBtn.addEventListener("click", async (e)=>{
            const userConfirmed = confirm('Are you sure want to update?');

            if(userConfirmed){
                const bookId = updateBtn.getAttribute('data-id');
                let updateParagraph = "";
                let column = "";

                if(e.target.closest('#update-summary')){
                     updateParagraph = document.getElementById('summary-paragraph-input').value;
                     column = "summary";

                }else if(e.target.closest('#update-notes')){
                     updateParagraph = document.getElementById('notes-paragraph-input').value;
                     column = "notes";
                }else{
                    console.log(e.target);
                    return;
                }


                try {
                    const response = await fetch(`/update/${bookId}`, {
                        method: 'POST',
                        headers: {
                            "Content-Type":"application/json"
                        },
                        body: JSON.stringify({updateParagraph, column})
                    });

                    if(response.ok){
                        alert('update sucessfull');
                        window.location.reload();
                    }else{
                        alert('update failed, please try again later');
                    }
                } catch (error) {
                    console.log(error);
                    alert('error updating book');
                }

            }else{
                alert('update cancelled');
            }
        });
    });

    deleteBtn.addEventListener("click", async() =>{
        const userConfirmed = confirm("Are you sure want to delete this book?");

        if(userConfirmed){
            const id = deleteBtn.getAttribute('data-id');

            try {
                const response = await fetch(`/delete/${id}`, {
                    method: 'DELETE',
                    headers: {
                        "Content-Type":"application/json"
                    }
                });

                if(response.ok){
                    alert('delete sucessfull');
                    window.location.href = "/"; 
                }else{
                    alert('delete failed, please try again later');
                }

            } catch (error) {
            
                console.log(error);
                alert('error deleting book');
            }
        }else{
            alert("delete cancelled")
        }
    })
    

});