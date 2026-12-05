const temaSistema = window.matchMedia("(prefers-color-scheme: dark)");
let preferenciaTema = null;

try {
    preferenciaTema = localStorage.getItem("tema");
} catch {
    // Mantener el selector disponible si el navegador bloquea el almacenamiento.
}

if (preferenciaTema !== "claro" && preferenciaTema !== "oscuro") {
    preferenciaTema = null;
}

document.documentElement.dataset.tema = preferenciaTema || (temaSistema.matches ? "oscuro" : "claro");

document.addEventListener("DOMContentLoaded", function () {
    const boton = document.getElementById("boton-tema");

    function aplicarTema(tema) {
        document.documentElement.dataset.tema = tema;
        boton.setAttribute("aria-label", tema === "oscuro" ? "Activar tema claro" : "Activar tema oscuro");
    }

    aplicarTema(document.documentElement.dataset.tema);

    boton.addEventListener("click", function () {
        preferenciaTema = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
        aplicarTema(preferenciaTema);

        try {
            localStorage.setItem("tema", preferenciaTema);
        } catch {
            // El tema cambia igualmente, aunque no se pueda guardar la elección.
        }
    });

    temaSistema.addEventListener("change", function () {
        if (preferenciaTema === null) {
            aplicarTema(temaSistema.matches ? "oscuro" : "claro");
        }
    });
});
