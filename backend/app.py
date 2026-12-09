
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import mysql.connector
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

db = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    port=int(os.getenv("DB_PORT", 4000)),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME"),
    ssl_ca=os.path.join(BASE_DIR, "isrgrootx1.pem"),
    ssl_verify_cert=True,
    ssl_verify_identity=True
)

@app.route("/")
def home():
    return "Portfolio Backend Connected!"

@app.route("/projects")
def get_projects():
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM projects")
    projects = cursor.fetchall()
    cursor.close()
    return jsonify(projects)

if __name__ == "__main__":
    app.run(debug=True)
