

function sendMessage() {
    let userName=document.querySelector(".name-input-js").value;
    alert(`${userName} Your Message sent successfully`); // ✅ popup
    document.getElementById("contactForm").reset(); // ✅ clear
  }

