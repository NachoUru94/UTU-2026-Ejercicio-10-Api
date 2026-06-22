const form = document.getElementById('myForm'); // Selecciona el formulario

form.addEventListener("submit", async (e) => {

    e.preventDefault(); // Evita que el formulario se envíe de la manera tradicional

    const name = document.getElementById('name').value; // Obtiene el valor del campo de nombre
    
    const payload = {
        name: name // Crea un objeto con el nombre
    };

    // Envía el payload al servidor usando fetch 
    const response = await fetch('api.php', { //await es a la espera = se puede usar en una función async
            method: 'POST', // Método de envío
            headers: {
                'Content-Type': 'application/json' // Indica que se enviará JSON
            },
            body: JSON.stringify(payload) // Convierte el objeto a JSON
    });

    const data = await response.json(); // Espera la respuesta y conviértela a JSON

    document.getElementById("responseMessage").textContent = data; // Muestra la respuesta del servidor en el elemento con id "responseMessage"

});

