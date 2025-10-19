// navbar start
document.addEventListener("DOMContentLoaded", function() {
  var navbar = document.getElementById("navbar");
  if (navbar) {
    fetch("navbar.html")
      .then(response => {
        if (!response.ok) {
          throw new Error("Navbar file not found");
        }
        return response.text();
      })
      .then(data => {
        navbar.innerHTML = data;
      })
      .catch(error => {
        console.error("Error loading navbar:", error);
      });
  }
//   navbar end
  //  Footer start
  var footer = document.getElementById("footer");
  if (footer) {
    fetch("footer.html")
      .then(response => {
        if (!response.ok) {
          throw new Error("Footer file not found");
        }
        return response.text();
      })
      .then(data => {
        footer.innerHTML = data;
      })
      .catch(error => {
        console.error("Error loading footer:", error);
      });
  }

});
// footer end
function bookNow(){
  window.location.href="contact us.html"
}







// --- After all fetch() calls in app.js ---
window.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash) {
    var el = document.querySelector(window.location.hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
});