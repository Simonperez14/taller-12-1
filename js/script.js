const URL = "https://japceibal.github.io/japflix_api/movies-data.json";

let moviesData = [];

// Cargar datos al iniciar
fetch(URL)
    .then(response => response.json())
    .then(data => {
        moviesData = data;
    })
    .catch(error => console.error("Error al cargar los datos:", error));

// Función para convertir vote_average en estrellas

function getStarsHTML(vote) {
    const fullStars = Math.round(vote / 2);
    let starsHTML = '<div class="star-rating">';
    for (let i = 1; i <= 5; i++) {
        starsHTML += `<span class="star ${i <= fullStars ? 'checked' : ''}">&#9733;</span>`;
    }
    starsHTML += '</div>';
    return starsHTML;
}


// Evento del botón buscar
const buscarBtn = document.getElementById("btnBuscar");
buscarBtn.addEventListener("click", () => {
    const input = document.getElementById("inputBuscar");
    const query = input.value.trim().toLowerCase();

    if (query === "") return;

    const resultados = moviesData.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.genres.join(", ").toLowerCase().includes(query) ||
        (movie.tagline && movie.tagline.toLowerCase().includes(query)) ||
        movie.overview.toLowerCase().includes(query)
    );

    // Mostrar resultados
    const container = document.getElementById("lista");
    const resultadosContainer = document.createElement("div");
    resultadosContainer.innerHTML = "";
    container.innerHTML = "";
    resultados.forEach(movie => {
        const item = document.createElement("div");
        item.innerHTML = `
                
            <h3>${movie.title}</h3>
            <p>${getStarsHTML(movie.vote_average)}</p>
            <p class="grey"><em>${movie.tagline || "Sin tagline"}</em></p>
            <hr>
        `;
        resultadosContainer.appendChild(item);

        item.addEventListener("click", () => {
            mostrarDetallePelicula(movie);
        });
    });




    container.appendChild(resultadosContainer);
});



const extraInfo = document.getElementById("movieExtraInfo");

function mostrarDetallePelicula(movie) {

    document.getElementById("movieOffcanvasLabel").textContent = movie.title;
    document.getElementById("movieOverview").textContent = movie.overview;

    // Géneros
    const genresList = document.getElementById("movieGenres");
    genresList.innerHTML = "";
    genresList.classList.add("list-unstyled");
    movie.genres.forEach(genre => {
        const li = document.createElement("li");
        li.textContent = genre.name;
        genresList.appendChild(li);
    });

    // Info extra en dropdown
    document.getElementById("year").textContent = `Year: ${movie.release_date.split("-")[0]}`;
    document.getElementById("runtime").textContent = `Runtime: ${movie.runtime} min`;
    document.getElementById("budget").textContent = `Budget: $${movie.budget.toLocaleString()}`;
    document.getElementById("revenue").textContent = `Revenue: $${movie.revenue.toLocaleString()}`;

    // Mostrar Offcanvas
    const offcanvasElement = document.getElementById("movieOffcanvas");
    const bsOffcanvas = new bootstrap.Offcanvas(offcanvasElement);
    bsOffcanvas.show();

}
