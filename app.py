from flask import Flask, render_template, request, flash

app = Flask(__name__)
app.secret_key = "cloud-edu-demo-secret"


@app.route("/")
def index():
    return render_template("index.html", page="home")


@app.route("/about")
def about():
    return render_template("about.html", page="about")


@app.route("/cloud-types")
def cloud_types():
    return render_template("cloud_types.html", page="cloud-types")


@app.route("/services")
def services():
    return render_template("services.html", page="services")


@app.route("/security")
def security():
    return render_template("security.html", page="security")


@app.route("/contact", methods=["POST"])
def contact():
    """Simple contact endpoint without persistence."""
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()

    if name and email:
        flash("Thanks! Your message has been received.", "success")
    else:
        flash("Please fill in your name and email.", "error")
    return render_template("index.html", page="home")


if __name__ == "__main__":
    app.run(debug=True)
