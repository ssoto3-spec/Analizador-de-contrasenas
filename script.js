function analizar() {
  var password = document.getElementById('pwd').value;
  var resultado = document.getElementById('resultado');
  var barra = document.getElementById("barra");

  if (password.length === 0) {
    resultado.textContent = 'Empieza a escribir...';
    resultado.style.color = '#555';
    return;
  }

  var puntos = 0;

  if (password.length >= 8)  puntos++;
  if (password.length >= 12) puntos++;
  if (/[A-Z]/.test(password)) puntos++;
  if (/[0-9]/.test(password)) puntos++;
  if (/[^A-Za-z0-9]/.test(password)) puntos++;

 if (puntos <= 1) {
    resultado.textContent = 'Muy débil';
    resultado.style.color = '#e74c3c';
    barra.style.width = '20%';
    barra.style.backgroundColor = '#e74c3c';
} else if (puntos === 2) {
    resultado.textContent = 'Débil';
    resultado.style.color = '#e67e22';
    barra.style.width = '40%';
    barra.style.backgroundColor = '#e67e22';
} else if (puntos === 3) {
    resultado.textContent = 'Media';
    resultado.style.color = '#f1c40f';
    barra.style.width = '60%';
    barra.style.backgroundColor = '#f1c40f';
} else if (puntos === 4) {
    resultado.textContent = 'Fuerte';
    resultado.style.color = '#2ecc71';
    barra.style.width = '80%';
    barra.style.backgroundColor = '#2ecc71';
} else {
    resultado.textContent = 'Muy fuerte';
    resultado.style.color = '#27ae60';
    barra.style.width = '100%';
    barra.style.backgroundColor = '#27ae60';
}
}

