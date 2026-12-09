const title = document.getElementById('title');
const nameField = document.getElementById('nameFiled');
const signinBtn = document.getElementById('signinBtn');
const signupBtn = document.getElementById('signupBtn');
  
signupBtn.oneclick = function(){
    title.innerHTML = "Sign Up";
    nameField.style.display = "block";
}
signinBtn.oneclick = function(){
    title.innerHTML = "Login";
    nameField.style.display = "none";
}

