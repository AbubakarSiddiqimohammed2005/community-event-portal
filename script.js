console.log("EventHub Website Loaded Successfully!");

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");

    if (form) {
        form.addEventListener("submit", submitForm);
    }

    loadSavedPreference();

    setMinDate();
});

/* =========================
   VALIDATION FUNCTIONS
========================= */

function validatePhone(phone) {

    const phonePattern = /^[6-9]\d{9}$/;
    return phonePattern.test(phone);
}

function validateEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

/* =========================
   EVENT FEE DISPLAY
========================= */

function showEventFee() {

    const event = document.getElementById("eventType").value;

    let fee = "";

    switch (event) {

        case "music":
            fee = "🎵 Registration Fee: Free";
            break;

        case "coding":
            fee = "💻 Registration Fee: ₹500";
            break;

        case "market":
            fee = "🛒 Registration Fee: Free";
            break;

        default:
            fee = "";
    }

    document.getElementById("eventFeeDisplay").innerHTML = fee;
}

/* =========================
   CHARACTER COUNTER
========================= */

function countChars() {

    const text = document.getElementById("message").value;

    document.getElementById("charCount").innerHTML =
        `${text.length} characters`;
}

/* =========================
   FORM SUBMISSION
========================= */

function submitForm(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const eventType = document.getElementById("eventType").value;

    const output = document.getElementById("outputMessage");

    output.classList.remove("text-danger", "text-success");

    if (name.length < 3) {

        output.classList.add("text-danger");
        output.innerHTML = "Please enter a valid name";
        return;
    }

    if (!validateEmail(email)) {

        output.classList.add("text-danger");
        output.innerHTML = "Please enter a valid email address";
        return;
    }

    if (!validatePhone(phone)) {

        output.classList.add("text-danger");
        output.innerHTML =
            "Please enter a valid 10-digit Indian mobile number";
        return;
    }

    if (date === "") {

        output.classList.add("text-danger");
        output.innerHTML = "Please select an event date";
        return;
    }

    if (eventType === "") {

        output.classList.add("text-danger");
        output.innerHTML = "Please select an event type";
        return;
    }

    const registrationData = {
        name,
        email,
        phone,
        date,
        eventType,
        message: document.getElementById("message").value,
        registeredOn: new Date().toLocaleString()
    };

    let registrations =
        JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.push(registrationData);

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );

    output.classList.add("text-success");
    output.innerHTML = "✅ Registration Successful!";

    document.getElementById("registrationForm").reset();

    document.getElementById("charCount").innerHTML =
        "0 characters";

    document.getElementById("eventFeeDisplay").innerHTML = "";
}

/* =========================
   IMAGE ENLARGE
========================= */

function enlargeImage(img) {

    if (img.style.transform === "scale(1.3)") {

        img.style.transform = "scale(1)";

    } else {

        img.style.transform = "scale(1.3)";
        img.style.transition = "0.4s";
    }
}

/* =========================
   VIDEO STATUS
========================= */

function videoReady() {

    document.getElementById("videoStatus").innerHTML =
        "🎥 Video Ready To Play";
}

/* =========================
   SAVE PREFERENCE
========================= */

function savePreference() {

    const pref =
        document.getElementById("prefEvent").value;

    const msg =
        document.getElementById("prefMessage");

    if (pref === "") {

        msg.innerHTML =
            "Please select an event preference";

        msg.style.color = "red";

        return;
    }

    localStorage.setItem("eventPreference", pref);
    sessionStorage.setItem("tempPreference", pref);

    msg.style.color = "green";
    msg.innerHTML = "✅ Preference Saved Successfully";
}

/* =========================
   LOAD PREFERENCE
========================= */

function loadSavedPreference() {

    const saved =
        localStorage.getItem("eventPreference");

    if (saved) {

        document.getElementById("prefEvent").value =
            saved;

        document.getElementById("prefMessage").innerHTML =
            "Saved Preference Loaded";
    }
}

/* =========================
   CLEAR PREFERENCES
========================= */

function clearPreferences() {

    localStorage.removeItem("eventPreference");
    sessionStorage.clear();

    document.getElementById("prefEvent").value = "";

    document.getElementById("prefMessage").innerHTML =
        "Preferences Cleared";

    document.getElementById("prefMessage").style.color =
        "red";
}

/* =========================
   GEOLOCATION
========================= */

function findLocation() {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        showPosition,
        showError,
        {
            enableHighAccuracy: true,
            timeout: 5000
        }
    );
}

function showPosition(position) {

    document.getElementById("geoResult").innerHTML =
        `
        <strong>📍 Your Location</strong><br>
        Latitude: ${position.coords.latitude}<br>
        Longitude: ${position.coords.longitude}
        `;
}

function showError(error) {

    switch (error.code) {

        case 1:
            alert("Permission Denied");
            break;

        case 2:
            alert("Location Unavailable");
            break;

        case 3:
            alert("Location Request Timeout");
            break;

        default:
            alert("Unknown Error");
    }
}

/* =========================
   DATE VALIDATION
========================= */

function setMinDate() {

    const dateInput =
        document.getElementById("date");

    if (dateInput) {

        const today =
            new Date().toISOString().split("T")[0];

        dateInput.min = today;
    }
}

/* =========================
   BEFORE LEAVE WARNING
========================= */

window.onbeforeunload = function () {

    return "Are you sure you want to leave this page?";
};

/* =========================
   SMOOTH SCROLLING
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
