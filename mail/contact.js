const boton = document.getElementById("sendMessageButton");

(function() {
  emailjs.init("kczbeWxq4LmAk94qt");
})();

boton.addEventListener("click", function(){
    boton.disabled = true;

    const params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    emailjs.send("service_e8z2utb", "template_8e3qcvc", params)
      .then(() => {
        alert("✅ Correo enviado con éxito");
    })
    .catch((err) => {
        console.error("Error:", err);
        alert("❌ Error al enviar el correo");
    })

    boton.disabled = false;
})