from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

app = Flask(
    __name__,
    static_folder="../frontend/build",
    static_url_path="/"
)
CORS(app)

# настройка базы данных
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///travel.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# модель города
class City(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    country = db.Column(db.String(100))
# модель места
class Place(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    description = db.Column(db.String(300))

    city_id = db.Column(db.Integer, db.ForeignKey("city.id"))
# модель событий
class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100))
    description = db.Column(db.String(300))
    city_id = db.Column(db.Integer, db.ForeignKey("city.id"))

@app.route("/")
def serve():
    return app.send_static_file("index.html")

# API для получения городов
@app.route("/api/cities")
def get_cities():
    cities = City.query.all()
    result = []
    for city in cities:
        result.append({
            "id": city.id,
            "name": city.name,
            "country": city.country
        })
    return jsonify(result)

# API для получения мест города
@app.route("/api/places/<int:city_id>")
def get_places(city_id):
    places = Place.query.filter_by(city_id=city_id).all()

    result = []
    for place in places:
        result.append({
            "id": place.id,
            "name": place.name,
            "description": place.description,
            "city_id": place.city_id
        })

    return jsonify(result)

# API для получения событий
@app.route("/api/events/<int:city_id>")
def get_events(city_id):
    events = Event.query.filter_by(city_id=city_id).all()

    result = []

    for event in events:
        result.append({
            "id": event.id,
            "title": event.title,
            "description": event.description
        })

    return jsonify(result)

with app.app_context():
        db.create_all()

        if City.query.count() == 0:

            paris = City(name="Paris", country="France")
            tokyo = City(name="Tokyo", country="Japan")
            rome = City(name="Rome", country="Italy")

            db.session.add_all([paris, tokyo, rome])
            db.session.commit()

            db.session.add_all([
                Place(name="Eiffel Tower", description="Famous tower in Paris", city_id=paris.id),
                Place(name="Louvre Museum", description="Largest art museum", city_id=paris.id),

                Place(name="Shibuya Crossing", description="Famous Tokyo crossing", city_id=tokyo.id),
                Place(name="Tokyo Tower", description="Observation tower", city_id=tokyo.id),

                Place(name="Colosseum", description="Ancient Roman arena", city_id=rome.id)
            ])

            db.session.add_all([
                Event(
                    title="French Bakery Visit",
                    description="Taste fresh croissants from a traditional Paris bakery.",
                    city_id=paris.id
                ),
                Event(
                    title="Eiffel Tower Sunset",
                    description="Watch the sunset near the Eiffel Tower.",
                    city_id=paris.id
                ),
                Event(
                    title="Animal Cafe",
                    description="Visit a Japanese cafe with cats or owls.",
                    city_id=tokyo.id
                ),
                Event(
                    title="Sushi Experience",
                    description="Try authentic sushi from a traditional restaurant.",
                    city_id=tokyo.id
                ),
                Event(
                    title="Authentic Italian Pizza",
                    description="Try real Roman pizza from a local pizzeria.",
                    city_id=rome.id
                ),
            ])

            db.session.commit()
            
if __name__ == "__main__": 
    app.run(host="0.0.0.0", port=5000, debug=True)