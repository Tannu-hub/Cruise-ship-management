// auth.js

// Login form submit
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCred => {
      const user = userCred.user;
      logAction(user.email, "Logged In");

      alert("Login successful!");
      window.location.href = "voyager.html"; // Default redirect
    })
    .catch(err => {
      alert("Login Failed: " + err.message);
      logAction("Guest", "Login Failed");
    });
});

// Logout
function logoutUser() {
  auth.signOut()
    .then(() => {
      logAction("User", "Logged Out");
      window.location.href = "index.html";
    });
}
