
  
  const users = [];

  
  const loginForm = document.querySelector("form:nth-of-type(1)");
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      alert("✅ Login geslaagd! Welkom " + email);
    } else {
      alert("❌ Onjuist e-mail of wachtwoord.");
    }
  });

  
  const signupForm = document.querySelector("form:nth-of-type(2)");
  signupForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;

    if (password !== confirm) {
      alert("❌ Wachtwoorden komen niet overeen.");
      return;
    }

    const exists = users.find(u => u.email === email);
    if (exists) {
      alert("❌ Account bestaat al.");
      return;
    }

    users.push({ email, password });
    alert("✅ Account aangemaakt! Je kan nu inloggen.");
    signupForm.reset();
  });

