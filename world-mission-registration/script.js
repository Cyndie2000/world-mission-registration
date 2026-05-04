const form = document.getElementById("registrationForm");
const participantList = document.getElementById("participantList");
const search = document.getElementById("search");

let participants = JSON.parse(localStorage.getItem("participants")) || [];

displayParticipants(participants);

const backgrounds = [
    "images (1).jpg",
    "images (2).jpg",
    "images.jpg",
    "maxresdefault.jpg"
];

let currentBackground = 0;

function changeBackground() {
    document.body.style.backgroundImage =
        `url('${backgrounds[currentBackground]}')`;

    currentBackground++;

    if (currentBackground >= backgrounds.length) {
        currentBackground = 0;
    }
}

changeBackground();

setInterval(changeBackground, 5000);

// SUBMIT FORM
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const country = document.getElementById("country").value.trim();
    const participationType = document.getElementById("participationType").value;
    const requests = document.getElementById("requests").value.trim();
    const terms = document.getElementById("terms").checked;

    if (!fullName || !email || !phone || !gender || !country || !participationType) {
        alert("Please fill all required fields");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Invalid email");
        return;
    }

    const phonePattern = /^[0-9]{8,15}$/;
    if (!phone.match(phonePattern)) {
        alert("Invalid phone number");
        return;
    }

    if (!terms) {
        alert("Accept terms first");
        return;
    }

    const participant = {
        fullName,
        email,
        phone,
        gender: gender.value,
        country,
        participationType,
        requests
    };

    participants.push(participant);
    localStorage.setItem("participants", JSON.stringify(participants));

    form.reset();
    displayParticipants(participants);

    alert("Registration successful!");
});

// DISPLAY FUNCTION
function displayParticipants(list) {
    participantList.innerHTML = "";

    list.forEach((p, index) => {
        participantList.innerHTML += `
            <div class="participant">
                <p><strong>Name:</strong> ${p.fullName}</p>
                <p><strong>Type:</strong> ${p.participationType}</p>
                <p><strong>Country:</strong> ${p.country}</p>
                <button onclick="deleteParticipant(${index})">Delete</button>
            </div>
        `;
    });
}

// DELETE
function deleteParticipant(index) {
    participants.splice(index, 1);
    localStorage.setItem("participants", JSON.stringify(participants));
    displayParticipants(participants);
}

// SEARCH
search.addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = participants.filter(p =>
        p.fullName.toLowerCase().includes(value) ||
        p.country.toLowerCase().includes(value) ||
        p.participationType.toLowerCase().includes(value)
    );

    displayParticipants(filtered);
});

