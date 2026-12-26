// Elementos de la página que se usan en este archivo
const boton = document.querySelector("#boton-propietarios");
const estado = document.querySelector("#estado-propietarios");
const lista = document.querySelector("#lista-propietarios");

const URL_API = "https://jsonplaceholder.typicode.com/users";

// Pide los datos sin bloquear la página
const cargarPropietarios = async () => {
  boton.disabled = true;
  estado.textContent = "Cargando propietarios...";

  try {
    const respuesta = await fetch(URL_API);

    // fetch no falla solo con un 404 o un 500, hay que revisarlo
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const propietarios = await respuesta.json();
    estado.textContent = `Se recibieron ${propietarios.length} propietarios.`;
  } catch (error) {
    estado.textContent =
      "No se pudieron cargar los propietarios. Revisa tu conexión e inténtalo de nuevo.";
  } finally {
    boton.disabled = false;
  }
};

boton.addEventListener("click", cargarPropietarios);
