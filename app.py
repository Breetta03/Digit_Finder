from flask import Flask, render_template, request
import tensorflow as tf
import numpy as np
from PIL import Image
import base64
import io
from flask import jsonify
app = Flask(__name__)
# Load trained model
model = tf.keras.models.load_model("mnist_digit_model.keras")
def preprocess_image(image):
    # Convert to grayscale
    image = image.convert("L")
    # Resize to 28x28
    image = image.resize((28, 28))
    # Convert to numpy array
    image = np.array(image)
    # Invert colors (MNIST style)
    image = 255 - image
    # Normalize
    image = image / 255.0
    # Reshape for CNN
    image = image.reshape(1, 28, 28, 1)
    return image
@app.route("/", methods=["GET", "POST"])
def home():
    prediction = None
    if request.method == "POST":
        file = request.files["image"]
        if file:
            image = Image.open(file)
            processed_image = preprocess_image(image)
            result = model.predict(processed_image, verbose=0)
            prediction = np.argmax(result)
    return render_template("index.html", prediction=prediction)
@app.route("/predict_canvas", methods=["POST"])
def predict_canvas():

    data = request.json["image"]

    data = data.split(",")[1]

    image_bytes = base64.b64decode(data)

    image = Image.open(
        io.BytesIO(image_bytes)
    )

    processed_image = preprocess_image(image)

    result = model.predict(
        processed_image,
        verbose=0
    )

    prediction = int(
        np.argmax(result)
    )

    confidence = float(
        np.max(result)
    )

    return jsonify({
        "prediction": prediction,
        "confidence":
            round(confidence * 100, 2)
    })
if __name__ == "__main__":
    app.run(debug=True)