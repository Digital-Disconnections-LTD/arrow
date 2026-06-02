/* Arrow landing — funnel submit (progressive enhancement). */
(function () {
  "use strict";
  var form = document.getElementById("lead-form");
  if (!form) return;
  var ok = document.getElementById("form-ok");
  var err = document.getElementById("form-err");
  var btn = form.querySelector("button[type=submit]");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var phone = form.phone.value.trim();
    if (!name || (!email && !phone)) { err.textContent = "Please add your name and an email or phone."; err.style.display = "block"; return; }
    ok.style.display = err.style.display = "none";
    btn.disabled = true; btn.textContent = "Sending…";
    fetch("contact.php", { method: "POST", body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok) { form.reset(); ok.style.display = "block"; ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
        else { err.style.display = "block"; }
      })
      .catch(function () { err.style.display = "block"; })
      .finally(function () { btn.disabled = false; btn.textContent = "Send it →"; });
  });
})();
