function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "test123" && password === "test1234") {
    window.location.href = "student.html";
  } else if (username === "tutor123" && password === "test1234") {
    window.location.href = "tutor.html";
  } else {
    alert("Invalid username or password");
  }
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  login();
});
