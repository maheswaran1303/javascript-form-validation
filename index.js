
document.getElementById("form-Validate").addEventListener('submit', function (event) {
    // console.log(event);
    event.preventDefault()

    let userName = document.getElementById("userName").value.trim() // trim() - remove front and back space 
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()
    let confirmPassword = document.getElementById("confirmPassword").value.trim()

    console.log(userName,email,password,confirmPassword);

    // span tag select ( Error Message ) :

    let passwordError = document.getElementById("password-error")
    let cPasswordError = document.getElementById("cPassword-error")

    // Name And Email Pattern :

    let uNamePattern = /^[A-Za-z]+ [A-Za-z]+$/;  // ^ (anchar) - logical And , $(last to first) , []-array literal , + - minumum 1 letter or above , space (convert Two Words ex: Mahes waran ) , A-Za-z - seuqance of characters 
    let emailPattern = /^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/  // [0-9] - numbers , @ - @ sumple must , again [a-z] {} - used minumum must 4 and 4 above , \. used . , again [a-z]{2,} - .com or .in 

    let isValid = true;

    if (userName == "") {
        document.getElementById("uName-error").innerText = "*Name Is Required"
        isValid = false;
    }
    else if (!uNamePattern.test(userName)) {
        document.getElementById("uName-error").innerText = "*Enter Your FullName"
        isValid = false;
    }
    else if (uNamePattern.test(userName)) {
        document.getElementById("uName-error").innerText = "";
    }


    if (email == "") {
        document.getElementById("email-error").innerText = "*Email Is Required"
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        document.getElementById("email-error").innerText = "*Enter Valid Email"
        isValid = false;
    }
    else if (emailPattern.test(email)) {
        document.getElementById("email-error").innerText = ""
    }

    if (password == "") {
        passwordError.innerText = "*Password Is Required"
        isValid = false;
    }
    else if (password.length < 3 || password.length > 10) {
        passwordError.innerText = "*Enter a password char between 3 to 9"
        isValid = false;
    }
    else {
        passwordError.innerText = ""
    }

    if (confirmPassword == "") {
        cPasswordError.innerText = "*Confirm Password Is Required"
        isValid = false;
    }
    else if (password !== confirmPassword) {
        cPasswordError.innerText = "*Password Not Match"
        isValid = false;
    }
    else {
        cPasswordError.innerText = ""
    }

    if (isValid) {
        alert(`Hi ${userName} Your Account Hase Been Created`)
        document.getElementById("userName").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("confirmPassword").value = "";
    }
})

