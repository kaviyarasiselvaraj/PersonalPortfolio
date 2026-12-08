
from flask import Flask, jsonify
import mysql.connector
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Kavi@2007",
    database="portfolio_db"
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
