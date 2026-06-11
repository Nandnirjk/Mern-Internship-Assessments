// =====================
// TOAST NOTIFICATION
// =====================

function showToast(message){

    const toast =
    document.getElementById("toast");

    toast.innerHTML = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);
}

// =====================
// PASSWORD STRENGTH
// =====================

function checkStrength(){

    const password =
    document.getElementById("password").value;

    const strength =
    document.getElementById("strength");

    if(password.length < 6){

        strength.innerHTML =
        "🔴 Weak Password";

        strength.style.color = "red";
    }

    else if(password.length < 10){

        strength.innerHTML =
        "🟡 Medium Password";

        strength.style.color = "orange";
    }

    else{

        strength.innerHTML =
        "🟢 Strong Password";

        strength.style.color = "lime";
    }
}

// =====================
// SHOW HIDE PASSWORD
// =====================

function togglePassword(id){

    const field =
    document.getElementById(id);

    if(field.type === "password"){

        field.type = "text";
    }

    else{

        field.type = "password";
    }
}

// =====================
// REGISTER USER
// =====================

function registerUser(){

    let username =
    document.getElementById("username").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let password =
    document.getElementById("password").value.trim();

    let phone =
    document.getElementById("phone").value.trim();

    if(
        username === "" ||
        email === "" ||
        password === "" ||
        phone === ""
    ){

        showToast("❌ All fields are required");
        return;
    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        showToast("❌ Invalid Email");
        return;
    }

    const user = {

        username,
        email,
        password,
        phone
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    showToast("✅ Registration Successful");

    setTimeout(() => {

        window.location.href =
        "login.html";

    }, 1500);
}

// =====================
// LOGIN USER
// =====================

function loginUser(){

    let username =
    document.getElementById(
        "loginUsername"
    ).value.trim();

    let password =
    document.getElementById(
        "loginPassword"
    ).value.trim();

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    if(!user){

        showToast(
        "❌ Please Register First"
        );

        return;
    }

    if(

        username === user.username &&
        password === user.password

    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        let count =
        parseInt(
            localStorage.getItem(
                "loginCount"
            )
        ) || 0;

        count++;

        localStorage.setItem(
            "loginCount",
            count
        );

        localStorage.setItem(
            "lastLogin",
            new Date().toLocaleString()
        );

        showToast(
        "✅ Login Successful"
        );

        setTimeout(() => {

            window.location.href =
            "home.html";

        }, 1200);
    }

    else{

        showToast(
        "❌ Invalid Username or Password"
        );
    }
}

// =====================
// DASHBOARD
// =====================

function showWelcome(){

    if(

        localStorage.getItem(
            "loggedIn"
        ) !== "true"

    ){

        window.location.href =
        "login.html";

        return;
    }

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    document.getElementById(
        "welcomeText"
    ).innerHTML =
    `Welcome, ${user.username} 👋`;

    document.getElementById(
        "profileName"
    ).innerHTML =
    user.username;

    document.getElementById(
        "profileEmail"
    ).innerHTML =
    user.email;

    document.getElementById(
        "profilePhone"
    ).innerHTML =
    user.phone;

    document.getElementById(
        "avatar"
    ).innerHTML =
    user.username
    .charAt(0)
    .toUpperCase();

    document.getElementById(
        "loginCount"
    ).innerHTML =
    localStorage.getItem(
        "loginCount"
    ) || 0;

    document.getElementById(
        "lastLogin"
    ).innerHTML =
    localStorage.getItem(
        "lastLogin"
    );

    setGreeting();

    updateClock();

    setInterval(
        updateClock,
        1000
    );
}

// =====================
// GREETING
// =====================

function setGreeting(){

    const hour =
    new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting =
        "☀️ Good Morning";
    }

    else if(hour < 18){

        greeting =
        "🌤️ Good Afternoon";
    }

    else{

        greeting =
        "🌙 Good Evening";
    }

    document.getElementById(
        "greeting"
    ).innerHTML =
    greeting;
}

// =====================
// CLOCK
// =====================

function updateClock(){

    const now =
    new Date();

    document.getElementById(
        "clock"
    ).innerHTML =
    now.toLocaleTimeString();

    document.getElementById(
        "date"
    ).innerHTML =
    now.toDateString();
}

// =====================
// DARK MODE
// =====================

function toggleTheme(){

    document.body.classList.toggle(
        "dark"
    );
}

// =====================
// EDIT PROFILE
// =====================

function editProfile(){

    const user =
    JSON.parse(
        localStorage.getItem("user")
    );

    const newName =
    prompt(
        "Enter New Username",
        user.username
    );

    if(newName){

        user.username =
        newName;

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        showWelcome();

        showToast(
        "✅ Profile Updated"
        );
    }
}

// =====================
// LOGOUT
// =====================

function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    showToast(
        "👋 Logged Out"
    );

    setTimeout(() => {

        window.location.href =
        "login.html";

    }, 1200);
}