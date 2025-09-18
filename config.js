


let rootPath = "https://mysite.itvarsity.org/api/ContactBook/"; // Change this to your root path
let apiKey= checkApiKey(); 

function checkApiKey() {

    if (!localStorage.getItem("apiKey")) {
        window.open("enter-api-key.html", "_self");
    } 
        return localStorage.getItem("apiKey");
    
} 