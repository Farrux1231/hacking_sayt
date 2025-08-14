document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); 

    let passwords = [
        "admin", "best", "gomoncey", "olexmoncey", "100110"
    ]

    let password = document.querySelector(".password").value;

    if(passwords.includes(String(password))){
        window.location.href = "../page/main.html";
        
    }else{
        console.log("wrong");
        
    }
});
