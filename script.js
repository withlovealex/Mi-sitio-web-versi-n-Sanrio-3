const temas = [
    {
        nombre: "Little Twin Stars",
        mensaje: "Bienvenido a la página de Little Twin Stars <3",
        descripcion: "Kiki y Lala son hermanos gemelos que vienen de las estrellas para aprender sobre la Tierra y repartir felicidad.",
        imagen: "img/stars.jpg",
        bgColor: "#ffe6f0",
        sectionColor: "#fff0f5",
        headerBg: "#f9a2b5",
        headerText: "white",
        titleColor: "#c71585"
    },
    {
        nombre: "Pompompurin",
        mensaje: "Bienvenido a la página de Pompompurin <3",
        descripcion: "Pompompurin es un adorable perrito golden retriever que ama las boinas, los postres y pasar tiempo con sus amigos.",
        imagen: "img/pompompurin.jpg",
        bgColor: "#fff9d6",
        sectionColor: "#fff5b1",
        headerBg: "#fbe049",
        headerText: "#5c4a00",
        titleColor: "#b8860b"
    },
    {
        nombre: "Keroppi",
        mensaje: "Bienvenido a la página de Keroppi <3",
        descripcion: "Keroppi es una divertida ranita que vive en Donut Pond y le encanta la aventura y el deporte.",
        imagen: "img/keropi.jpg",
        bgColor: "#e6ffe6",
        sectionColor: "#ccffcc",
        headerBg: "#7cac55",
        headerText: "white",
        titleColor: "#2e8b57"
    },
    {
        nombre: "Cinnamoroll",
        mensaje: "Bienvenido a la página de Cinnamoroll <3",
        descripcion: "Cinnamoroll es un tierno perrito blanco con largas orejas que puede volar y vive en el cielo.",
        imagen: "img/cinnamoroll.jpg",
        bgColor: "#e6f7ff",
        sectionColor: "#cceeff",
        headerBg: "#98caeb",
        headerText: "#003366",
        titleColor: "#1e90ff"
    },
    {
        nombre: "Kuromi",
        mensaje: "Bienvenido a la página de Kuromi <3",
        descripcion: "Kuromi es traviesa pero adorable, le gusta el color negro, escribir en su diario y tiene un estilo rebelde.",
        imagen: "img/kuromi.jpg",
        bgColor: "#f3e6ff",
        sectionColor: "#e6ccff",
        headerBg: "#b887c6",
        headerText: "white",
        titleColor: "#6a0dad"
    }
];

let indice = 0;

const boton = document.getElementById("cambiarTema");
const imagen = document.getElementById("mainImage");
const sectionText = document.getElementById("sectionText");
const sectionTitle = document.getElementById("sectionTitle");
const toast = document.getElementById("toast");

boton.addEventListener("click", () => {
    indice++;
    if (indice >= temas.length) {
        indice = 0;
    }

    const tema = temas[indice];

    document.documentElement.style.setProperty('--bg-color', tema.bgColor);
    document.documentElement.style.setProperty('--section-color', tema.sectionColor);
    document.documentElement.style.setProperty('--header-bg', tema.headerBg);
    document.documentElement.style.setProperty('--header-text', tema.headerText);
    document.documentElement.style.setProperty('--title-color', tema.titleColor);

    imagen.src = tema.imagen;

    sectionTitle.textContent = tema.nombre;
    sectionText.textContent = tema.descripcion;

    toast.textContent = tema.mensaje;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
});