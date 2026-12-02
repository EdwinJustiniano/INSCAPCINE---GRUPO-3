// Año automático del pie de página
document.addEventListener("DOMContentLoaded", function () {
    const anio = document.getElementById("anio");
    if (anio) anio.textContent = new Date().getFullYear();

    // Buscador sencillo de películas
    const buscador = document.getElementById("buscarPelicula");
    const peliculas = document.querySelectorAll(".pelicula-item");
    const mensaje = document.getElementById("sinResultados");

    if (buscador) {
        buscador.addEventListener("input", function () {
            const texto = buscador.value.trim().toLowerCase();
            let visibles = 0;

            peliculas.forEach(function (pelicula) {
                const titulo = pelicula.dataset.titulo || "";
                const coincide = titulo.includes(texto);
                pelicula.classList.toggle("d-none", !coincide);
                if (coincide) visibles++;
            });

            if (mensaje) mensaje.classList.toggle("d-none", visibles !== 0);
        });
    }
});
