// Elementos de la página que se usan en este archivo
const boton = document.querySelector("#boton-propietarios");
const estado = document.querySelector("#estado-propietarios");
const lista = document.querySelector("#lista-propietarios");

const URL_API = "https://jsonplaceholder.typicode.com/users";

// Crea una tarjeta; textContent muestra los datos como texto, nunca como HTML
const crearTarjeta = ({ name, email, address }) => {
  const tarjeta = document.createElement("article");

  const titulo = document.createElement("h3");
  titulo.textContent = name;

  const ciudad = document.createElement("p");
  ciudad.textContent = `Ciudad: ${address.city}`;

  const correo = document.createElement("p");
  correo.textContent = `Correo: ${email}`;

  tarjeta.append(titulo, ciudad, correo);
  return tarjeta;
};

// Pide los datos sin bloquear la página
const cargarPropietarios = async () => {
  boton.disabled = true;
  lista.replaceChildren();
  estado.textContent = "Cargando propietarios...";

  try {
    const respuesta = await fetch(URL_API);

    // fetch no falla solo con un 404 o un 500, hay que revisarlo
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const propietarios = await respuesta.json();
    lista.append(...propietarios.map(crearTarjeta));
    estado.textContent = `Se muestran ${propietarios.length} propietarios de ejemplo.`;
  } catch (error) {
    estado.textContent =
      "No se pudieron cargar los propietarios. Revisa tu conexión e inténtalo de nuevo.";
  } finally {
    boton.disabled = false;
  }
};

boton.addEventListener("click", cargarPropietarios);
