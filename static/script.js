const canvas =
    document.getElementById("digitCanvas");

const ctx =
    canvas.getContext("2d");

ctx.fillStyle = "black";

ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
);

ctx.strokeStyle = "white";

ctx.lineWidth = 18;

ctx.lineCap = "round";

let drawing = false;

canvas.addEventListener(
    "mousedown",
    () => {
        drawing = true;
    }
);

canvas.addEventListener(
    "mouseup",
    () => {
        drawing = false;

        ctx.beginPath();
    }
);

canvas.addEventListener(
    "mousemove",
    draw
);

function draw(event) {

    if (!drawing) return;

    const rect =
        canvas.getBoundingClientRect();

    const x =
        event.clientX - rect.left;

    const y =
        event.clientY - rect.top;

    ctx.lineTo(x, y);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(x, y);
}

document.getElementById(
    "clearCanvas"
).addEventListener(
    "click",
    () => {

        ctx.fillStyle = "black";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
    }
);
document.getElementById(
    "predictCanvas"
).addEventListener(
    "click",
    async () => {

        const imageData =
            canvas.toDataURL();

        const response =
            await fetch(
                "/predict_canvas",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        image: imageData
                    })
                }
            );

        const result =
            await response.json();

        document.getElementById(
    "canvasPrediction"
).innerHTML =

    `Prediction:
     ${result.prediction}
     <br>
     Confidence:
     ${result.confidence}%

     <br><br>

     <button onclick="speakDigit(${result.prediction})">

         🔊 Speak

     </button>`;
    }
);
function speakDigit(digit) {

    const message =
        new SpeechSynthesisUtterance(
            `The predicted digit is ${digit}`
        );

    message.rate = 0.9;

    message.pitch = 1;

    message.volume = 1;

    speechSynthesis.speak(message);
}