const film = document.getElementById("film-form");
const titleElement = document.querySelector("#title");
const imdbRateElement = document.querySelector("#imdb-rate");
const imgUrlElement = document.querySelector("#img-url");
const cardBody = document.querySelectorAll(".card-body")[1];
const clear = document.getElementById("clear-films");

eventListeners();

function eventListeners() {
    form.addEventListener("submit", addFilm);
    document.addEventListener("DOMContentLoaded", function() {
        let films = Storage.getFilmsFromStorage();
        UI.loadAllFilms(films);
    })

    cardBody.addEventListener("click", deleteFilm);
    clear.addEventListener("click", clearAllFilms);
}

function addFilm(e) {
    const title = titleElement.value;
    const imdbRate = imdbRateElement.value;
    const imgUrl = imgUrlElement.value;

    if(title === "" || imdbRate === "" || imgUrl === "") {
        UI.displayMessages("Tüm alanları doldurun.", "danger");
    }
    else {
        const newFilm = new Film(title, imdbRate, imgUrl);
        UI.addFilmToUI(newFilm);
        Storage.addFilmToStorage(newFilm);
        UI.displayMessages("Film başarıyla eklendi.", "success");
    }

    UI.clearInputs(titleElement, imdbRateElement, imgUrlElement);

    e.preventDefault();
}

function deleteFilm(e) {
    if(e.target.id === "delete-film") {
        UI.deleteFilmFromUI(e.target);

        Storage.deleteFilmFromStorage(e.target.parentElement.previousElementSibling.previousElementSibling.textContent);
        UI.displayMessages("Silme işlemi başarılı.", "success");
    }
}

function clearAllFilms() {
    if(confirm("Emin misiniz?")) {
        UI.clearAllFilmsFromUI();
        Storage.clearAllFilmsFromStorage();
    }
}