from flask import Flask, abort, render_template
from jinja2 import TemplateNotFound
from werkzeug.routing import BaseConverter

app = Flask(__name__, static_folder="src/html", static_url_path="", template_folder="src/html")


class PageNameConverter(BaseConverter):
    regex = r"[A-Za-z0-9_-]+"


app.url_map.converters["page_name"] = PageNameConverter


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/<page_name:page>/")
def page(page):
    try:
        return render_template(f"{page}/index.html")
    except TemplateNotFound:
        abort(404)


if __name__ == "__main__":
    app.run("0.0.0.0", 80, debug=True)
