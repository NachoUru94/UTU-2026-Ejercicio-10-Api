const form = document.querySelector('form'); // Selecciona el formulario

form.addEventListener('submit', async (event) => {

    event.preventDefault(); // Evita el envío tradicional del formulario

    const name = document.getElementById('name').value; // Obtiene el valor del campo de nombre

    const payload = { name: name }; // Crea un objeto con el nombre


})