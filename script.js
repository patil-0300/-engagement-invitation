document.getElementById("openBtn").onclick = function () {

    document.querySelector(".seal").style.display = "none";

    document.getElementById("doorContainer")
        .classList.add("open");

    setTimeout(function () {

        document.getElementById("mainContent")
            .style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1800);

};

/* Countdown */

const targetDate =
new Date("July 19, 2026 12:00:00").getTime();

setInterval(function () {

    const now = new Date().getTime();

    const distance = targetDate - now;

    document.getElementById("days").innerHTML =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerHTML =
        Math.floor(
            (distance % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );

    document.getElementById("minutes").innerHTML =
        Math.floor(
            (distance % (1000 * 60 * 60))
            / (1000 * 60)
        );

    document.getElementById("seconds").innerHTML =
        Math.floor(
            (distance % (1000 * 60))
            / 1000
        );

}, 1000);

/* Scratch Card */

const canvas =
document.getElementById("scratchCanvas");

const ctx =
canvas.getContext("2d");

canvas.width = 535;
canvas.height = 235;

ctx.fillStyle = "#d8a34d";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle = "white";
ctx.font = "bold 34px serif";
ctx.fillText("Scratch Here ✨",130,120);

let isDrawing = false;

/* Mouse Support */

canvas.addEventListener("mousedown", () => {
    isDrawing = true;
});

canvas.addEventListener("mouseup", () => {
    isDrawing = false;
});

canvas.addEventListener("mouseleave", () => {
    isDrawing = false;
});

canvas.addEventListener("mousemove", (e) => {

    if (!isDrawing) return;

    ctx.globalCompositeOperation =
        "destination-out";

    ctx.beginPath();

    ctx.arc(
        e.offsetX,
        e.offsetY,
        20,
        0,
        Math.PI * 2
    );

    ctx.fill();

});

/* Touch Support */

canvas.addEventListener("touchstart", () => {
    isDrawing = true;
});

canvas.addEventListener("touchend", () => {
    isDrawing = false;
});

canvas.addEventListener("touchmove", (e) => {

    e.preventDefault();

    const rect =
        canvas.getBoundingClientRect();

    const touch =
        e.touches[0];

    const x =
        touch.clientX - rect.left;

    const y =
        touch.clientY - rect.top;

    ctx.globalCompositeOperation =
        "destination-out";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        25,
        0,
        Math.PI * 2
    );

    ctx.fill();

});