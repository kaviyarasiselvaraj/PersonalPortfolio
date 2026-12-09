
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import mysql.connector
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        port=int(os.getenv("DB_PORT", 4000)),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        ssl_ca=os.path.join(BASE_DIR, "isrgrootx1.pem"),
        ssl_verify_cert=True,
        ssl_verify_identity=True,
        connection_timeout=20
    )


@app.route("/")
def home():
    return "Portfolio Backend Connected!"


@app.route("/projects")
def get_projects():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT * FROM projects")
        projects = cursor.fetchall()

        return jsonify(projects)

    except mysql.connector.Error:
        app.logger.exception("Database error while fetching projects")
        return jsonify({"error": "Unable to fetch projects"}), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()


@app.route("/contact", methods=["POST"])
def save_contact():
    connection = None
    cursor = None

    try:
        data = request.get_json(silent=True) or {}

        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        subject = data.get("subject", "").strip()
        message = data.get("message", "").strip()

        if not all([name, email, subject, message]):
            return jsonify({
                "error": "Please fill all fields"
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor()

        query = """
            INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES (%s, %s, %s, %s)
        """

        cursor.execute(query, (name, email, subject, message))
        connection.commit()

        return jsonify({
            "success": True,
            "message": "Message sent successfully!"
        }), 201

    except mysql.connector.Error:
        app.logger.exception("Database error while saving contact message")

        if connection:
            connection.rollback()

        return jsonify({
            "error": "Unable to send message. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()


if __name__ == "__main__":
    app.run(debug=True)
