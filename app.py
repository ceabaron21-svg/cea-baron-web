import os
from urllib.parse import quote
from flask import Flask, render_template

app = Flask(__name__)

# Usa variable de entorno en producción; deja el fallback en local
WHATSAPP_NUMERO = os.getenv("CEABARON_WA_NUMERO") or "573232200144"


SERVICIOS = (
    {
        "categoria": "Moto",
        "titulo": "Licencia A2",
        "frase": "¡Dos ruedas, nuevos caminos!",
        "detalle": (
            "Descubre la libertad de conducir una motocicleta. "
            "Prepárate con formación teórica y práctica para "
            "desarrollar tus habilidades, ganar confianza y "
            "disfrutar cada recorrido con responsabilidad."
        ),
        "precio": "Consultar plan",
        "wa_msg": "Hola CEA BARÓN, quiero información y horarios para la licencia A2.",
    },
    {
        "categoria": "Carro",
        "titulo": "Licencia B1",
        "frase": "¡Tu independencia comienza al volante!",
        "detalle": (
            "Da el primer paso hacia nuevas oportunidades. "
            "Aprende a conducir un automóvil particular, "
            "desarrolla tus habilidades y adquiere la confianza "
            "necesaria para recorrer nuevos caminos."
        ),
        "precio": "Consultar plan",
        "wa_msg": "Hola CEA BARÓN, quiero información y horarios para la licencia B1.",
    },
    {
        "categoria": "Servicio público",
        "titulo": "Licencia C1",
        "frase": "¡Conduce hacia nuevas oportunidades!",
        "detalle": (
            "Amplía tus posibilidades con la formación para licencia C1. "
            "Desarrolla habilidades de conducción, fortalece tus "
            "conocimientos de seguridad vial y prepárate para "
            "asumir nuevos retos."
        ),
        "precio": "Consultar plan",
        "wa_msg": "Hola CEA BARÓN, quiero información y horarios para la licencia C1.",
    },
    {
        "categoria": "Complemento",
        "titulo": "Paquete de horas / Refuerzo",
        "frase": "¡Recupera la confianza al volante!",
        "detalle": (
            "¿Hace tiempo que no conduces o quieres mejorar tus habilidades? "
            "Refuerza tus conocimientos, practica maniobras y vuelve "
            "a conducir con mayor seguridad y tranquilidad."
        ),
        "precio": "Por horas",
        "wa_msg": "Hola CEA BARÓN, me interesa un paquete de horas o refuerzo.",
    },
    {
        "categoria": "Certificación",
        "titulo": "Certificado de manejo defensivo",
        "frase": "¡Conduce con prevención y respalda tu experiencia!",
        "detalle": (
            "Fortalece tus técnicas de prevención, anticipación "
            "al riesgo y seguridad vial. Ideal para conductores "
            "y empresas que requieren certificar competencias "
            "en manejo defensivo."
        ),
        "precio": "Consultar plan",
        "wa_msg": "Hola CEA BARÓN, quiero información sobre el certificado de manejo defensivo.",
    },
)


FLOTA = (
    {
        "tipo": "Moto",
        "nombre": "Flota de entrenamiento moto",
        "estado": "Terreno y pista · Revisión constante",
        "imagen": "img/foto_1.webp",
    },
    {
        "tipo": "Carro",
        "nombre": "Flota de entrenamiento carro",
        "estado": "Acompañamiento vial · Doble comando",
        "imagen": "img/foto_2.webp",
    },
    {
        "tipo": "Pista",
        "nombre": "Circuito y maniobras",
        "estado": "Control de equilibrio, frenado y giros",
        "imagen": "img/foto_3.webp",
    },
    {
        "tipo": "Aula",
        "nombre": "Formación teórica y normativa",
        "estado": "Señalización, prevención y criterio vial",
        "imagen": "img/foto_4.webp",
    },
    {
        "tipo": "Práctica",
        "nombre": "Acompañamiento en vía",
        "estado": "Tráfico real con instructor",
        "imagen": "img/foto_5.webp",
    },
)


# Selección ligera para el fondo del hero
HERO_VIDEOS = (
    "videos/invitacion.mp4",
    "videos/apagar_carro.mp4",
    "videos/teoria.mp4",
)


def link_whatsapp(mensaje: str, numero: str = WHATSAPP_NUMERO) -> str:
    return f"https://wa.me/{numero}?text={quote(mensaje)}"


def construir_servicios() -> list[dict]:
    return [
        {**item, "wa_url": link_whatsapp(item["wa_msg"])}
        for item in SERVICIOS
    ]


@app.context_processor
def inyectar_contacto():
    return {
        "wa_general": link_whatsapp(
            "Hola CEA BARÓN, quiero cotizar un curso y conocer horarios."
        ),
        "wa_inscripcion": link_whatsapp(
            "Hola CEA BARÓN, me interesa inscribirme y revisar requisitos."
        ),
        "wa_financiacion": link_whatsapp(
            "Hola CEA BARÓN, quiero financiar mi licencia con Addi o Sistecrédito."
        ),
    }


@app.get("/")
def inicio():
    return render_template(
        "inicio.html",
        titulo="Inicio",
        servicios=construir_servicios(),
        flota=FLOTA,
        hero_videos=HERO_VIDEOS,
    )


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "1") == "1"
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=debug_mode)
    