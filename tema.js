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

    const estado = document.getElementById("estado-infraestructura");
    const aviso = document.getElementById("aviso-infraestructura");
    const hora = document.getElementById("hora-infraestructura");
    const comprobar = document.getElementById("comprobar-infraestructura");

    async function comprobarInfraestructura() {
        if (comprobar.disabled) {
            return;
        }

        comprobar.disabled = true;
        estado.dataset.estado = "comprobando";
        estado.textContent = "Comprobando infraestructura…";
        aviso.hidden = true;

        const controlador = new AbortController();
        const espera = setTimeout(function () {
            controlador.abort();
        }, 5000);

        try {
            const respuesta = await fetch("https://lista.superfurri.com/lista-compra/health.php", {
                method: "GET",
                cache: "no-store",
                credentials: "omit",
                signal: controlador.signal
            });

            if (!respuesta.ok) {
                throw new Error("Respuesta HTTP incorrecta");
            }

            const datos = await respuesta.json();
            if (datos === null || datos.status !== "ok") {
                throw new Error("Estado no verificado");
            }

            estado.dataset.estado = "ok";
            estado.textContent = "Infraestructura operativa";
        } catch {
            estado.dataset.estado = "error";
            estado.textContent = "Disponibilidad no verificada";
            aviso.hidden = false;
        } finally {
            clearTimeout(espera);
            const fecha = new Date();
            hora.dateTime = fecha.toISOString();
            hora.textContent = [fecha.getHours(), fecha.getMinutes(), fecha.getSeconds()]
                .map(numero => String(numero).padStart(2, "0")).join(":");
            comprobar.disabled = false;
        }
    }

    comprobar.addEventListener("click", comprobarInfraestructura);
    comprobarInfraestructura();
});
