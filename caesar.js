// Alfabeto español: 27 letras, con Ñ
const ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

// Corre cada letra k lugares. k positivo cifra, k negativo descifra.
function correr(texto, k) {
  let resultado = "";
  for (const letra of texto.toUpperCase()) {
    const i = ABC.indexOf(letra);
    if (i === -1) {
      resultado += letra;                       // espacio, signo, número: queda igual
    } else {
      const j = (i + k + ABC.length) % ABC.length;  // la vuelta de Z a A
      resultado += ABC[j];
    }
  }
  return resultado;
}

function cifrar(texto, k) {
  return correr(texto, k);
}

function descifrar(texto, k) {
  return correr(texto, -k);
}

// Exporta para poder probarlo fuera del navegador
if (typeof module !== "undefined") module.exports = { cifrar, descifrar };

// Conexión con la página
if (typeof document !== "undefined") {
  const mensaje = document.getElementById("mensaje");
  const clave = document.getElementById("clave");
  const valor = document.getElementById("valor");
  const salida = document.getElementById("salida");

  function actualizar() {
    const k = Number(clave.value);
    const modo = document.querySelector('input[name="modo"]:checked').value;
    valor.textContent = k;
    salida.textContent = modo === "cifrar" ? cifrar(mensaje.value, k) : descifrar(mensaje.value, k);
  }

  mensaje.addEventListener("input", actualizar);
  clave.addEventListener("input", actualizar);
  document.querySelectorAll('input[name="modo"]').forEach(r => r.addEventListener("change", actualizar));
  actualizar();
}
