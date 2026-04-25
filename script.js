
const btn = document.getElementById("mode-toggle");

// Load saved mode
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    btn.textContent = "☀️";
}

// Toggle
btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme", "dark");
        btn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        btn.textContent = "🌙";
    }
});



//================= blog js===================//

function filterBlog(category){
    let cards = document.querySelectorAll(".blog-card");

    cards.forEach(card => {
        let tag = card.querySelector(".tag").innerText;

        if(category === "all"){
            card.style.display = "block";
        } 
        else if(tag === category){
            card.style.display = "block";
        } 
        else{
            card.style.display = "none";
        }
    });
}

//======================contact js=======================//

let form = document.getElementById("form");
let status = document.getElementById("status");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || subject === "" || message === ""){
        status.innerText = "Please fill all fields";
        status.style.color = "red";
        return;
    }

    status.innerText = "Message sent successfully!";
    status.style.color = "lightgreen";

    form.reset();
});