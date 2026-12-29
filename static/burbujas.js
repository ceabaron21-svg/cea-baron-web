document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS DE LA BURBUJA COMERCIAL

    const comercial = document.getElementById("burbuja-comercial");
    const titulo = document.getElementById("burbuja-titulo");
    const texto = document.getElementById("burbuja-texto");
    const icono = document.getElementById("burbuja-icono");
    const enlace = document.getElementById("burbuja-enlace");
    const cerrarComercial = document.getElementById("burbuja-cerrar");

    // ELEMENTOS DE FINANCIACIÓN

    const financiacion = document.getElementById("financiacion-burbuja");
    const cerrarFinanciacion = document.getElementById("financiacion-cerrar");
    const enlaceFinanciacion = document.getElementById("financiacion-enlace");

    if (
        !comercial || !titulo || !texto || !icono || !enlace ||
        !cerrarComercial || !financiacion ||
        !cerrarFinanciacion || !enlaceFinanciacion
    ) {
        return;
    }

    // WHATSAPP

    const whatsappGeneral =
        document.querySelector(".whatsapp-flotante")?.href || "#contacto";

    const numero = whatsappGeneral.match(/wa\.me\/(\d+)/)?.[1];

    if (numero) {
        const mensaje = encodeURIComponent(
            "Hola CEA BARÓN, quiero financiar mi licencia."
        );

        enlaceFinanciacion.href =
            `https://wa.me/${numero}?text=${mensaje}`;
    } else {
        enlaceFinanciacion.href = "#contacto";
        enlaceFinanciacion.removeAttribute("target");
    }

    // MENSAJES COMERCIALES

    const mensajes = [
        {
            icono: "👋",
            titulo: "¡Bienvenido a CEA BARÓN!",
            texto: "Tu próxima aventura comienza aquí. Descubre nuestros cursos.",
            boton: "Conocer nuestros cursos",
            url: "#servicios"
        },
        {
            icono: "💬",
            titulo: "¿Tienes preguntas? ¡Hablemos!",
            texto: "Conoce nuestros cursos, precios y horarios.",
            boton: "Hablar por WhatsApp",
            url: whatsappGeneral
        },
        {
            icono: "🎓",
            titulo: "¡Da el primer paso hacia tu licencia!",
            texto: "Conoce cómo inscribirte en nuestros cursos A2, B1 y C1.",
            boton: "Quiero inscribirme",
            url: whatsappGeneral
        }
    ];

    let indice = 0;
    let comercialCerrada = false;
    let financiacionCerrada = false;

    let financiacionProgramada = false;
    let temporizadorFinanciacion = null;

    const desplazamientoMinimo = 80;

    // ACTUALIZAR MENSAJE COMERCIAL

    function actualizarMensaje() {
        const mensaje = mensajes[indice];

        icono.textContent = mensaje.icono;
        titulo.textContent = mensaje.titulo;
        texto.textContent = mensaje.texto;
        enlace.textContent = mensaje.boton;
        enlace.href = mensaje.url;

        if (mensaje.url.startsWith("https://")) {
            enlace.target = "_blank";
            enlace.rel = "noopener noreferrer";
        } else {
            enlace.removeAttribute("target");
            enlace.removeAttribute("rel");
        }

        indice = (indice + 1) % mensajes.length;
    }

    // CONTROLAR VISIBILIDAD

    function controlarBurbujas() {

        if (window.scrollY <= desplazamientoMinimo) {
            comercial.classList.remove("burbuja-visible");
            financiacion.classList.remove("financiacion-visible");

            clearTimeout(temporizadorFinanciacion);
            financiacionProgramada = false;
            return;
        }

        // PRIMERA BURBUJA

        if (!comercialCerrada) {
            comercial.classList.add("burbuja-visible");
        }

        // SEGUNDA BURBUJA, DESPUÉS DE 3 SEGUNDOS

        if (!financiacionCerrada && !financiacionProgramada) {

            financiacionProgramada = true;

            temporizadorFinanciacion = setTimeout(() => {

                if (
                    window.scrollY > desplazamientoMinimo &&
                    !financiacionCerrada
                ) {
                    financiacion.classList.add("financiacion-visible");
                }

            }, 3000);
        }
    }

    // CERRAR BURBUJA COMERCIAL

    cerrarComercial.addEventListener("click", () => {
        comercialCerrada = true;
        comercial.classList.remove("burbuja-visible");
    });

    // CERRAR BURBUJA DE FINANCIACIÓN

    cerrarFinanciacion.addEventListener("click", () => {
        financiacionCerrada = true;
        financiacion.classList.remove("financiacion-visible");
    });

    // DETECTAR DESPLAZAMIENTO

    window.addEventListener(
        "scroll",
        controlarBurbujas,
        { passive: true }
    );

    // INICIAR

    actualizarMensaje();
    controlarBurbujas();

    // Cambiar solo el contenido comercial cada 7 segundos,
    // sin ocultar la burbuja.

    setInterval(() => {
        if (!comercialCerrada) {
            actualizarMensaje();
        }
    }, 7000);

});