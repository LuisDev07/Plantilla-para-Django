// Código para menú hamburguesa y scroll bloqueado
const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
    document.body.style.overflow = "hidden"; // Bloquear scroll
});

cerrar.addEventListener("click", cerrarMenu);

function cerrarMenu() {
    nav.classList.remove("visible");
    document.body.style.overflow = "auto"; // Restaurar scroll
}

document.addEventListener("click", (e) => {
    if (
        nav.classList.contains("visible") &&
        !nav.contains(e.target) &&
        !abrir.contains(e.target)
    ) {
        cerrarMenu();
    }
});
