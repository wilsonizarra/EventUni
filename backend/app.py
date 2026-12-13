from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
from pathlib import Path

app = Flask(__name__)
CORS(app)

BASE_DIR = Path(__file__).resolve().parent
DATABASE = BASE_DIR / "eventuni.db"


# CONEXIÓN CON SQLITE
def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# CREAR TABLAS
def initialize_database():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS eventos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            categoria TEXT NOT NULL,
            fecha TEXT NOT NULL,
            lugar TEXT NOT NULL,
            estado TEXT NOT NULL
        )
    """)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS participantes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            correo TEXT NOT NULL UNIQUE,
            telefono TEXT,
            carrera TEXT
        )
    """)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS inscripciones (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            participante_id INTEGER NOT NULL,
            evento_id INTEGER NOT NULL,
            fecha TEXT NOT NULL,
            estado TEXT NOT NULL,
            FOREIGN KEY (participante_id) REFERENCES participantes(id),
            FOREIGN KEY (evento_id) REFERENCES eventos(id),
            UNIQUE (participante_id, evento_id)
        )
    """)

    connection.commit()
    connection.close()


# RUTA PRINCIPAL
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "mensaje": "Bienvenido a la API de EventUni",
        "estado": "Servidor funcionando"
    })


# COMPROBAR API
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "mensaje": "API de EventUni funcionando correctamente",
        "base_datos": "SQLite"
    })


# =====================================
# CRUD DE EVENTOS
# =====================================

# CONSULTAR EVENTOS
@app.route("/api/eventos", methods=["GET"])
def obtener_eventos():
    connection = get_db_connection()

    eventos = connection.execute(
        "SELECT * FROM eventos ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(evento) for evento in eventos])


# REGISTRAR EVENTO
@app.route("/api/eventos", methods=["POST"])
def registrar_evento():
    datos = request.get_json(silent=True) or {}

    campos = ["nombre", "categoria", "fecha", "lugar", "estado"]

    if any(not str(datos.get(campo, "")).strip() for campo in campos):
        return jsonify({"error": "Todos los campos son obligatorios"}), 400

    connection = get_db_connection()

    cursor = connection.execute("""
        INSERT INTO eventos (nombre, categoria, fecha, lugar, estado)
        VALUES (?, ?, ?, ?, ?)
    """, tuple(datos[campo].strip() for campo in campos))

    connection.commit()
    nuevo_id = cursor.lastrowid
    connection.close()

    return jsonify({
        "mensaje": "Evento registrado correctamente",
        "id": nuevo_id
    }), 201


# ACTUALIZAR EVENTO
@app.route("/api/eventos/<int:evento_id>", methods=["PUT"])
def actualizar_evento(evento_id):
    datos = request.get_json(silent=True) or {}

    campos = ["nombre", "categoria", "fecha", "lugar", "estado"]

    if any(not str(datos.get(campo, "")).strip() for campo in campos):
        return jsonify({"error": "Todos los campos son obligatorios"}), 400

    connection = get_db_connection()

    resultado = connection.execute("""
        UPDATE eventos
        SET nombre = ?, categoria = ?, fecha = ?, lugar = ?, estado = ?
        WHERE id = ?
    """, (
        datos["nombre"].strip(),
        datos["categoria"].strip(),
        datos["fecha"].strip(),
        datos["lugar"].strip(),
        datos["estado"].strip(),
        evento_id
    ))

    connection.commit()
    connection.close()

    if resultado.rowcount == 0:
        return jsonify({"error": "Evento no encontrado"}), 404

    return jsonify({"mensaje": "Evento actualizado correctamente"})


# ELIMINAR EVENTO
@app.route("/api/eventos/<int:evento_id>", methods=["DELETE"])
def eliminar_evento(evento_id):
    connection = get_db_connection()

    # Eliminar primero sus inscripciones relacionadas
    connection.execute(
        "DELETE FROM inscripciones WHERE evento_id = ?",
        (evento_id,)
    )

    resultado = connection.execute(
        "DELETE FROM eventos WHERE id = ?",
        (evento_id,)
    )

    connection.commit()
    connection.close()

    if resultado.rowcount == 0:
        return jsonify({"error": "Evento no encontrado"}), 404

    return jsonify({"mensaje": "Evento eliminado correctamente"})


# =====================================
# CRUD DE PARTICIPANTES
# =====================================

# CONSULTAR PARTICIPANTES
@app.route("/api/participantes", methods=["GET"])
def obtener_participantes():
    connection = get_db_connection()

    participantes = connection.execute(
        "SELECT * FROM participantes ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(persona) for persona in participantes])


# REGISTRAR PARTICIPANTE
@app.route("/api/participantes", methods=["POST"])
def registrar_participante():
    datos = request.get_json(silent=True) or {}

    campos = ["nombre", "correo", "telefono", "carrera"]

    if any(not str(datos.get(campo, "")).strip() for campo in campos):
        return jsonify({"error": "Todos los campos son obligatorios"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO participantes (nombre, correo, telefono, carrera)
            VALUES (?, ?, ?, ?)
        """, tuple(datos[campo].strip() for campo in campos))

        connection.commit()
        nuevo_id = cursor.lastrowid

        return jsonify({
            "mensaje": "Participante registrado correctamente",
            "id": nuevo_id
        }), 201

    except sqlite3.IntegrityError:
        return jsonify({
            "error": "Ya existe un participante con ese correo"
        }), 409

    finally:
        connection.close()


# ACTUALIZAR PARTICIPANTE
@app.route("/api/participantes/<int:participante_id>", methods=["PUT"])
def actualizar_participante(participante_id):
    datos = request.get_json(silent=True) or {}

    campos = ["nombre", "correo", "telefono", "carrera"]

    if any(not str(datos.get(campo, "")).strip() for campo in campos):
        return jsonify({"error": "Todos los campos son obligatorios"}), 400

    connection = get_db_connection()

    try:
        resultado = connection.execute("""
            UPDATE participantes
            SET nombre = ?, correo = ?, telefono = ?, carrera = ?
            WHERE id = ?
        """, (
            datos["nombre"].strip(),
            datos["correo"].strip(),
            datos["telefono"].strip(),
            datos["carrera"].strip(),
            participante_id
        ))

        connection.commit()

        if resultado.rowcount == 0:
            return jsonify({"error": "Participante no encontrado"}), 404

        return jsonify({
            "mensaje": "Participante actualizado correctamente"
        })

    except sqlite3.IntegrityError:
        return jsonify({
            "error": "El correo ya pertenece a otro participante"
        }), 409

    finally:
        connection.close()


# ELIMINAR PARTICIPANTE
@app.route("/api/participantes/<int:participante_id>", methods=["DELETE"])
def eliminar_participante(participante_id):
    connection = get_db_connection()

    # Eliminar primero sus inscripciones relacionadas
    connection.execute(
        "DELETE FROM inscripciones WHERE participante_id = ?",
        (participante_id,)
    )

    resultado = connection.execute(
        "DELETE FROM participantes WHERE id = ?",
        (participante_id,)
    )

    connection.commit()
    connection.close()

    if resultado.rowcount == 0:
        return jsonify({"error": "Participante no encontrado"}), 404

    return jsonify({
        "mensaje": "Participante eliminado correctamente"
    })

# ==========================================
# CRUD DE INSCRIPCIONES
# ==========================================

# CONSULTAR INSCRIPCIONES
@app.route("/api/inscripciones", methods=["GET"])
def obtener_inscripciones():
    conn = get_db_connection()

    inscripciones = conn.execute("""
        SELECT
            i.id,
            i.participante_id,
            p.nombre AS participante,
            i.evento_id,
            e.nombre AS evento,
            i.fecha,
            i.estado
        FROM inscripciones i
        INNER JOIN participantes p ON i.participante_id = p.id
        INNER JOIN eventos e ON i.evento_id = e.id
        ORDER BY i.id DESC
    """).fetchall()

    conn.close()

    return jsonify([dict(i) for i in inscripciones]), 200


# REGISTRAR INSCRIPCIÓN
@app.route("/api/inscripciones", methods=["POST"])
def registrar_inscripcion():
    datos = request.get_json()

    if not datos:
        return jsonify({"error": "No se enviaron datos"}), 400

    participante_id = datos.get("participante_id")
    evento_id = datos.get("evento_id")
    fecha = datos.get("fecha")
    estado = datos.get("estado", "Confirmada")

    if not participante_id or not evento_id or not fecha:
        return jsonify({
            "error": "Participante, evento y fecha son obligatorios"
        }), 400

    conn = get_db_connection()

    participante = conn.execute(
        "SELECT id FROM participantes WHERE id = ?",
        (participante_id,)
    ).fetchone()

    evento = conn.execute(
        "SELECT id FROM eventos WHERE id = ?",
        (evento_id,)
    ).fetchone()

    if not participante:
        conn.close()
        return jsonify({"error": "El participante no existe"}), 404

    if not evento:
        conn.close()
        return jsonify({"error": "El evento no existe"}), 404

    try:
        cursor = conn.execute("""
            INSERT INTO inscripciones
            (participante_id, evento_id, fecha, estado)
            VALUES (?, ?, ?, ?)
        """, (participante_id, evento_id, fecha, estado))

        conn.commit()
        nuevo_id = cursor.lastrowid
        conn.close()

        return jsonify({
            "id": nuevo_id,
            "mensaje": "Inscripción registrada correctamente"
        }), 201

    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({
            "error": "El participante ya está inscrito en este evento"
        }), 409


# ACTUALIZAR INSCRIPCIÓN
@app.route("/api/inscripciones/<int:inscripcion_id>", methods=["PUT"])
def actualizar_inscripcion(inscripcion_id):
    datos = request.get_json()

    if not datos or not datos.get("estado"):
        return jsonify({"error": "Debe enviar el nuevo estado"}), 400

    conn = get_db_connection()

    cursor = conn.execute("""
        UPDATE inscripciones
        SET estado = ?
        WHERE id = ?
    """, (datos["estado"], inscripcion_id))

    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Inscripción no encontrada"}), 404

    conn.close()

    return jsonify({
        "mensaje": "Inscripción actualizada correctamente"
    }), 200


# ELIMINAR INSCRIPCIÓN
@app.route("/api/inscripciones/<int:inscripcion_id>", methods=["DELETE"])
def eliminar_inscripcion(inscripcion_id):
    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM inscripciones WHERE id = ?",
        (inscripcion_id,)
    )

    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Inscripción no encontrada"}), 404

    conn.close()

    return jsonify({
        "mensaje": "Inscripción eliminada correctamente"
    }), 200

# INICIAR SERVIDOR
if __name__ == "__main__":
    initialize_database()

    print("Base de datos EventUni preparada.")
    print("CRUD de eventos disponible.")
    print("CRUD de participantes disponible.")

    app.run(debug=True, port=5000)