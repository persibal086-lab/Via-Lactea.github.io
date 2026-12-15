(() => {
    const photoWall = document.getElementById("extra-photo-wall");
    if (!photoWall) return;

    const photos = [
        "WhatsApp Image 2026-09-17 at 8.01.19 PM.jpeg",
        "WhatsApp Image 2026-09-18 at 8.03.07 PM.jpeg",
        "WhatsApp Image 2026-09-27 at 12.27.10 PM.jpeg",
        "WhatsApp Image 2026-10-01 at 7.00.31 PM.jpeg",
        "WhatsApp Image 2026-10-01 at 7.55.33 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 10.11.54 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 12.53.26 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 12.53.27 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 12.53.30 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 12.53.31 PM.jpeg",
        "WhatsApp Image 2026-11-20 at 9.01.31 PM.jpeg",
        "xd.jpeg",
        "xd 2.0.jpeg"
    ];

    for (let index = photos.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [photos[index], photos[swapIndex]] = [photos[swapIndex], photos[index]];
    }

    for (const photo of photos) {
        const frame = document.createElement("figure");
        frame.className = "extra-photo";
        frame.style.setProperty("--photo-tilt", `${(Math.random() * 6 - 3).toFixed(1)}deg`);

        const image = document.createElement("img");
        image.src = `Imagenes%20karen/${encodeURIComponent(photo)}`;
        image.alt = "";
        image.decoding = "async";
        image.loading = "eager";

        frame.append(image);
        photoWall.append(frame);
    }
})();
