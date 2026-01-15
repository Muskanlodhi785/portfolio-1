function toggleMenu() {
    document.getElementById("dropdown").classList.toggle("active");
}
function openForm() {
    document.getElementById("formContainer").innerHTML = `
        <div class="contact-overlay">
            <div class="form-container">
                <span class="close-btn" onclick="closeForm()">✖</span>
                <h2>📧</h2>
                <h1>if you like my work contact me</h1>

                <form>
                    <input type="text" placeholder="name" id="name">
                    <input type="text" placeholder="email" id="email">
                    <input type="text" placeholder="message" id="message">
                </form>
                                <button id="sendmsg" onclick="inputMsg()">send messsage</button>
            </div>
        </div>
    `;
}

function closeForm() {
    document.getElementById("formContainer").innerHTML = "";
}

function reset(){
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}
function inputMsg() {
   
    if(document.getElementById("name").value == "" || document.getElementById("email").value == "" || document.getElementById("message").value == ""){
        alert("Please fill all the fields");
    }
    else{
        alert("Message sent!");
    }
    reset();

}


document.getElementById("hireBtn").addEventListener("click", function () {
    document.getElementById("hirepara").innerHTML = `
    <div class="contact-overlay">
    <div class="div-para">
    <span class="close-btn" onclick="closehire()">✖</span>
    👩‍💻 I am a beginner MERN Stack development student with a strong interest in web development.<br>
    🌱 I have completed HTML, CSS, and JavaScript and I am continuously learning and improving my skills.<br>
    🚀 I am open to internships, learning opportunities, and small projects.<br>
    📩 Feel free to contact me if you would like to work together.
</div>
</div>

    `;
});
function closehire() {
    document.getElementById("hirepara").innerHTML = "";
}
