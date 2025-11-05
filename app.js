document.addEventListener("DOMContentLoaded", function () {
  // Navbar
  var navbar = document.getElementById("navbar");
  if (navbar) {
    fetch("./navbar.html")
      .then(function (res) {
        if (!res.ok) throw new Error("Navbar file not found");
        return res.text();
      })
      .then(function (data) {
        navbar.innerHTML = data;
      })
      .catch(function (err) {
        console.error("Error loading navbar:", err);
      });
  }

  // Footer
  var footer = document.getElementById("footer");
  if (footer) {
    fetch("./footer.html")
      .then(function (res) {
        if (!res.ok) throw new Error("Footer file not found");
        return res.text();
      })
      .then(function (data) {
        footer.innerHTML = data;
      })
      .catch(function (err) {
        console.error("Error loading footer:", err);
      });
  }
});

// ==================== FIREBASE START ====================
var firebaseConfig = {
  apiKey: "AIzaSyAel9RQGCUb9Ogjd-Q2cnqIqYY7wcREt0w",
  authDomain: "glamour-touch-beauty-sal-a166f.firebaseapp.com",
  databaseURL: "https://glamour-touch-beauty-sal-a166f-default-rtdb.firebaseio.com",
  projectId: "glamour-touch-beauty-sal-a166f",
  storageBucket: "glamour-touch-beauty-sal-a166f.appspot.com",
  messagingSenderId: "144564319039",
  appId: "1:144564319039:web:203b6d625199cef8fd998a"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var database = firebase.database();
// ==========================================================

// =============== CONTACT FORM ===================
function saveData() {
  showLoader("Sending your message...");

  var contact = {
    firstName: document.getElementById("bFirstName").value,
  lastName: document.getElementById("bLastName").value,
  email: document.getElementById("bEmail").value,
  phone: document.getElementById("bPhone").value,
  service: document.getElementById("bService").value,
  date: document.getElementById("bDate").value,
 time: `${document.getElementById("bHour").value}:${document.getElementById("bMinute").value} ${document.getElementById("bAmPm").value}`,
  notes: document.getElementById("bNotes").value
  };

  database.ref("contacts").push(contact)
    .then(() => {
      hideLoader();
      Swal.fire({
        title: "Message Sent!",
        text: "Thank you for reaching out to us.",
        icon: "success",
        confirmButtonColor: "#5A3E9D"
      });
      document.getElementById("bookingForm").reset();
    })
    .catch(err => {
      hideLoader();
      Swal.fire({
        title: "Error!",
        text: err.message,
        icon: "error",
        confirmButtonColor: "#5A3E9D"
      });
    });
}

// =============== TEAM FORM ===================
function saveCustomer() {
  showLoader("Submitting your application...");

  // Validation
  if (!document.getElementById("cFirstName").value.trim() ||
      !document.getElementById("cEmail").value.trim() ||
      !document.getElementById("cPhone").value.trim() ||
      document.getElementById("cProvince").value === "Province") {

    hideLoader();
    Swal.fire({
      title: "Missing Information",
      text: "Please fill out all required fields before submitting.",
      icon: "warning",
      confirmButtonColor: "#5A3E9D"
    });
    return;
  }

  var customer = {
    firstName: document.getElementById("cFirstName").value,
    lastName: document.getElementById("cLastName").value,
    email: document.getElementById("cEmail").value,
    phone: document.getElementById("cPhone").value,
    address: document.getElementById("cAddress").value,
    city: document.getElementById("cCity").value,
    province: document.getElementById("cProvince").value,
    postal: document.getElementById("cPostal").value,
    notes: document.getElementById("cNotes").value,
    fileURL: "No File Uploaded" // Just so you know there was no file
  };

  database.ref("customers").push(customer)
    .then(() => {
      hideLoader();
      Swal.fire({
        title: "Application Submitted!",
        text: "Your data has been saved successfully.",
        icon: "success",
        confirmButtonColor: "#5A3E9D"
      });
      document.getElementById("customerForm").reset();
    })
    .catch(err => {
      hideLoader();
      Swal.fire({
        title: "Error!",
        text: err.message,
        icon: "error",
        confirmButtonColor: "#5A3E9D"
      });
    });
}

// =============== EXTRA NAVIGATION FUNCTION ===================
function bookNow() {
  window.location.href = "contact us.html";
}

// Smooth scroll if hash in URL
window.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash) {
    var el = document.querySelector(window.location.hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
});

// ======================== GLOBAL LOADER CONTROL ========================
function showLoader(message = "Please wait...") {
  var overlay = document.getElementById("loadingOverlay");
  if (overlay) {
    overlay.querySelector("div.mt-3").textContent = message;
    overlay.style.pointerEvents = "auto";
    overlay.style.opacity = "1";
    overlay.style.transform = "scale(1)";
  }
}

function hideLoader() {
  var overlay = document.getElementById("loadingOverlay");
  if (overlay) {
    overlay.style.opacity = "0";
    overlay.style.transform = "scale(1.05)";
    overlay.style.pointerEvents = "none";
    setTimeout(() => overlay.style.display = "none", 400);
  }
}