from flask import Flask, send_from_directory

app: Flask = Flask(__name__,static_folder="src/html", static_url_path="")

@app.route("/")
def index():
    return send_from_directory("src/html", "index.html",);

if __name__ == "__main__":
    app.run("0.0.0.0", 80, debug=True)
