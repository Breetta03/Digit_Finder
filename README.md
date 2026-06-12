# 🚀 Digit Finder

Digit Finder is an AI-powered handwritten digit recognition web application built using TensorFlow and Flask.

Users can either upload a digit image or draw a digit directly on the website canvas, and the CNN model predicts the digit in real time.

✨ Features

* Upload handwritten digit images
* Draw digits directly on a canvas
* Real-time digit prediction
* Voice output for predictions
* Modern black-and-green UI
* CNN model trained on the MNIST dataset
* 98% test accuracy

🛠️ Technologies Used

Machine Learning

* TensorFlow
* Keras
* NumPy

Backend

* Flask
* Pillow

Frontend

* HTML
* CSS
* JavaScript
* Canvas API
* Speech Synthesis API

🧠 CNN Architecture

Input (28×28×1)

↓

Conv2D (32 filters, 3×3)

↓

MaxPooling2D (2×2)

↓

Flatten

↓

Dense (128 neurons)

↓

Dense (10 neurons, Softmax)

📊 Model Performance

* Dataset: MNIST Handwritten Digits
* Test Accuracy: 98%

👩‍💻 Developer

Breetta J

