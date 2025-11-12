import { db } from "./firebase-config.js";
import { collection, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const btnRegistrar = document.getElementById("btnRegistrar");
const mensaje = document.getElementById("mensaje");

btnRegistrar.addEventListener("click", async () => {
  const nombre = document.getElementById("nombre").value.trim();
  const materia = document.getElementById("materia").value.trim();

  if (nombre === "" || materia === "") {
    mensaje.style.color = "red";
    mensaje.textContent = "Por favor, completa todos los campos.";
    return;
  }

  try {
    await addDoc(collection(db, "asistencias"), {
      nombre: nombre,
      materia: materia,
      fecha: Timestamp.now()
    });

    mensaje.style.color = "green";
    mensaje.textContent = "✅ Asistencia registrada correctamente";
    
    document.getElementById("nombre").value = "";
    document.getElementById("materia").value = "";
  } catch (error) {
    mensaje.style.color = "red";
    mensaje.textContent = "❌ Error al registrar asistencia";
    console.error(error);
  }
});
