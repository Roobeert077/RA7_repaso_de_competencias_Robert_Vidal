// Esta función evita repetir código al mostrar resultados.
const mostrarResultado = (elemento, texto, clase) => {
  elemento.textContent = texto;
  elemento.classList.remove("correcto", "incorrecto");
  elemento.classList.add(clase);
};

// Práctica de condicionales.
document.querySelector("#notaBtn").addEventListener("click", () => {
  const nota = Number(document.querySelector("#notaInput").value);
  const resultado = document.querySelector("#notaResultado");

  if (Number.isNaN(nota) || nota < 0 || nota > 10) {
    mostrarResultado(resultado, "Escribe una nota válida entre 0 y 10.", "incorrecto");
    document.querySelector("#barraNota").style.width = "0";
  } else if (nota >= 5) {
    mostrarResultado(resultado, "Aprobado.", "correcto");
    document.querySelector("#barraNota").style.width = `${nota * 10}%`;
  } else {
    mostrarResultado(resultado, "Suspendido.", "incorrecto");
    document.querySelector("#barraNota").style.width = `${nota * 10}%`;
  }
});

// Práctica visual de bucles.
document.querySelector("#bucleBtn").addEventListener("click", () => {
  const contenedor = document.querySelector("#bucleResultado");
  contenedor.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const vuelta = document.createElement("span");
    vuelta.textContent = `Vuelta ${i}`;
    contenedor.appendChild(vuelta);
  }
});

// Práctica de arrays.
document.querySelector("#arrayBtn").addEventListener("click", () => {
  const input = document.querySelector("#arrayInput");
  const valor = input.value.trim();

  if (valor !== "") {
    const item = document.createElement("li");
    item.textContent = valor;
    document.querySelector("#arrayLista").appendChild(item);

    const chip = document.createElement("span");
    chip.textContent = valor;
    document.querySelector("#arrayChips").appendChild(chip);

    input.value = "";
  }
});

// Práctica visual de funciones.
document.querySelector("#funcionBtn").addEventListener("click", () => {
  const nombre = document.querySelector("#funcionInput").value.trim() || "compañero";
  document.querySelector("#funcionResultado").textContent = saludar(nombre);
});

function saludar(nombre) {
  return `Hola, ${nombre}`;
}

// Práctica de DOM.
document.querySelector("#domBtn").addEventListener("click", () => {
  document.querySelector("#domTexto").textContent = "Texto cambiado usando el DOM.";
});

document.querySelector("#domColorBtn").addEventListener("click", () => {
  document.querySelector("#domTexto").style.backgroundColor = "#d1e7dd";
});

// Práctica de eventos.
let clics = 0;

document.querySelector("#clickBtn").addEventListener("click", () => {
  clics++;
  document.querySelector("#clickResultado").textContent = `Clics: ${clics}`;

  const caja = document.createElement("span");
  document.querySelector("#clickCajas").appendChild(caja);
});

// Práctica de Math.
document.querySelector("#dadoBtn").addEventListener("click", () => {
  const dado = Math.floor(Math.random() * 6) + 1;
  document.querySelector("#dadoResultado").textContent = dado;
  document.querySelector("#dadoMensaje").textContent = `Ha salido el número ${dado}.`;
});

// Práctica visual de strings.
document.querySelector("#stringBtn").addEventListener("click", () => {
  const frase = document.querySelector("#stringInput").value.trim();
  const resultado = document.querySelector("#stringResultado");

  if (frase === "") {
    mostrarResultado(resultado, "Escribe una frase primero.", "incorrecto");
    return;
  }

  mostrarResultado(resultado, `Tiene ${frase.length} caracteres. En mayúsculas: ${frase.toUpperCase()}`, "correcto");
});

// Práctica visual de fechas.
document.querySelector("#fechaBtn").addEventListener("click", () => {
  const hoy = new Date();
  const fecha = hoy.toLocaleDateString("es-ES");
  document.querySelector("#fechaResultado").textContent = `Hoy es ${fecha}.`;
});

// Práctica de formularios.
document.querySelector("#formulario").addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.querySelector("#nombreInput").value.trim();
  const email = document.querySelector("#emailInput").value.trim();
  const resultado = document.querySelector("#formResultado");

  if (nombre.length < 2) {
    mostrarResultado(resultado, "El nombre debe tener al menos 2 letras.", "incorrecto");
  } else if (!email.includes("@") || !email.includes(".")) {
    mostrarResultado(resultado, "El correo debe tener @ y punto.", "incorrecto");
  } else {
    mostrarResultado(resultado, `Formulario correcto. Hola, ${nombre}.`, "correcto");
  }
});
