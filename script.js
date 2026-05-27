console.log("Website Loaded");

document
.getElementById("registrationForm")
.addEventListener("submit", submitForm);

function validatePhone(phone){

    let phonePattern = /^[0-9]{10}$/;

    return phonePattern.test(phone);
}

function validateEmail(email){

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

function showEventFee(){

    let event =
    document.getElementById("eventType").value;

    let fee = "";

    if(event == "music"){
        fee = "Fee: Free";
    }

    else if(event == "coding"){
        fee = "Fee: $10";
    }

    else if(event == "market"){
        fee = "Fee: Free";
    }

    document.getElementById("eventFeeDisplay")
    .innerHTML = fee;
}

function countChars(){

    let text =
    document.getElementById("message").value;

    document.getElementById("charCount")
    .innerHTML =
    text.length + " characters";
}

function submitForm(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let phone =
    document.getElementById("phone").value.trim();

    let date =
    document.getElementById("date").value;

    let eventType =
    document.getElementById("eventType").value;

    let output =
    document.getElementById("outputMessage");

    if(name === ""){

        output.style.color = "red";

        output.innerHTML =
        "Please enter your name";

        return;
    }

    if(!validateEmail(email)){

        output.style.color = "red";

        output.innerHTML =
        "Please enter a valid email address";

        return;
    }

    if(!validatePhone(phone)){

        output.style.color = "red";

        output.innerHTML =
        "Please enter a valid 10 digit phone number";

        return;
    }

    if(date === ""){

        output.style.color = "red";

        output.innerHTML =
        "Please select a date";

        return;
    }

    if(eventType === ""){

        output.style.color = "red";

        output.innerHTML =
        "Please select an event type";

        return;
    }

    output.style.color = "green";

    output.innerHTML =
    "✅ Registration Successful!";

    document
    .getElementById("registrationForm")
    .reset();

    document
    .getElementById("charCount")
    .innerHTML =
    "0 characters";

    document
    .getElementById("eventFeeDisplay")
    .innerHTML = "";
}

function enlargeImage(img){

    if(img.style.transform == "scale(1.2)"){

        img.style.transform = "scale(1)";
    }

    else{

        img.style.transform = "scale(1.2)";
    }
}

function videoReady(){

    document
    .getElementById("videoStatus")
    .innerHTML =
    "🎥 Video ready to play";
}

window.onbeforeunload = function(){

    return "Are you sure you want to leave?";
}

function savePreference(){

    let pref =
    document.getElementById("prefEvent").value;

    if(pref == ""){

        document
        .getElementById("prefMessage")
        .innerHTML =
        "Please select a preference";

        return;
    }

    localStorage.setItem(
        "eventPreference",
        pref
    );

    sessionStorage.setItem(
        "tempPreference",
        pref
    );

    document
    .getElementById("prefMessage")
    .innerHTML =
    "✅ Preference Saved";
}

window.onload = function(){

    let saved =
    localStorage.getItem("eventPreference");

    if(saved){

        document
        .getElementById("prefEvent")
        .value = saved;
    }
}

function clearPreferences(){

    localStorage.clear();

    sessionStorage.clear();

    document
    .getElementById("prefMessage")
    .innerHTML =
    "Preferences Cleared";
}

function findLocation(){

    navigator.geolocation.getCurrentPosition(

        showPosition,
        showError,

        {
            enableHighAccuracy: true,
            timeout: 5000
        }
    );
}

function showPosition(position){

    document
    .getElementById("geoResult")
    .innerHTML =

    "📍 Latitude: " +
    position.coords.latitude +

    "<br>📍 Longitude: " +
    position.coords.longitude;
}

function showError(error){

    if(error.code == 1){

        alert("Permission Denied");
    }

    else if(error.code == 3){

        alert("Location Request Timeout");
    }
}