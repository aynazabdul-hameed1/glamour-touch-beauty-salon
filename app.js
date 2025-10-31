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
  apiKey: "AIzaSyBHAePKqgu3FDISJcO89LhmGwoG_7yktRU",
  authDomain: "glamour-touch-beauty-salon.firebaseapp.com",
  databaseURL: "https://glamour-touch-beauty-salon-default-rtdb.firebaseio.com",
  projectId: "glamour-touch-beauty-salon",
  storageBucket: "glamour-touch-beauty-salon.appspot.com",
  messagingSenderId: "824808005319",
  appId: "1:82480825e7210dbf7628e2"
};

var app = firebase.initializeApp(firebaseConfig);
var database = firebase.database();
var storage = firebase.storage(); // ✅ REQUIRED — You forgot this line
// ==========================================================

// =============== CONTACT FORM ===================
function saveContactsaveData() {
  showLoader("Sending your message...");

  var contact = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value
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
      document.getElementById("contactForm").reset();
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
  showLoader("Uploading your application...");

  var file = document.getElementById("cFile").files[0];
  if (!file) {
    hideLoader();
    Swal.fire({
      title: "No file selected",
      text: "Please upload your resume or file.",
      icon: "warning",
      confirmButtonColor: "#5A3E9D"
    });
    return;
  }

  var storageRef = storage.ref("uploads/" + Date.now() + "_" + file.name);

  storageRef.put(file)
    .then(snapshot => snapshot.ref.getDownloadURL())
    .then(url => {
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
        fileURL: url
      };
      return database.ref("customers").push(customer);
    })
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

