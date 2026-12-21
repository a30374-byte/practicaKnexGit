document.querySelector("#saludar").addEventListener("click", async() => {
    const respuesta = await fetch('/api/saludo');
    const datos = await respuesta.json();
    document.querySelector("#resultado").textContent = datos.mensaje;
});

document.querySelector("#btn-curso").addEventListener("click", async() => {
    const respuesta = await fetch('/api/curso');
    const datos = await respuesta.json();
    document.querySelector("#info-curso").textContent = datos.curso + " " + datos.alumnos + " alumnos";
});


document.querySelector("#form-tarea").addEventListener("submit", async() => {
    const lista = await fetch('/api/tareas');
    document.querySelector("#lista-tareas").innerHTML = "";

    for (const item of lista ) {
        const li = document.createElement("li");
        document.querySelector("#lista-tareas").textContent = "Hola" + item;
    }
});

