import { db } from "./firebase-config.js";
import { collection, getDocs, orderBy, query } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const tabla = document.getElementById("tablaAsistencias");

async function cargarAsistencias() {
  tabla.innerHTML = "<tr><td colspan='3' style='text-align:center;'>Cargando registros...</td></tr>";

  try {
    // Consultar la colección "asistencias" ordenada por fecha
    const q = query(collection(db, "asistencias"), orderBy("fecha", "desc"));
    const querySnapshot = await getDocs(q);

    tabla.innerHTML = ""; // Limpiar tabla

    if (querySnapshot.empty) {
      tabla.innerHTML = "<tr><td colspan='3' style='text-align:center;'>No hay registros aún.</td></tr>";
      return;
    }

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const fecha = data.fecha.toDate().toLocaleString();

      const fila = `
        <tr>
          <td>${data.nombre}</td>
          <td>${data.materia}</td>
          <td>${fecha}</td>
        </tr>
      `;
      tabla.innerHTML += fila;
    });
  } catch (error) {
    tabla.innerHTML = `<tr><td colspan='3' style='color:red;text-align:center;'>Error al cargar los datos.</td></tr>`;
    console.error("Error al obtener asistencias:", error);
  }
}

cargarAsistencias();
