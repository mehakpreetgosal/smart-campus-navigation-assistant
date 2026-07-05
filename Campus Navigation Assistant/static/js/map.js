function setupMap(imageId) {
    const img = document.getElementById(imageId);

    if (!img) return;

    let scale = 1;
    let originX = 0;
    let originY = 0;
    let isDragging = false;
    let startX, startY;

    function updateTransform() {
        img.style.transform =
            `translate(${originX}px, ${originY}px) scale(${scale})`;
    }

    img.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX - originX;
        startY = e.clientY - originY;
        img.style.cursor = "grabbing";
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        originX = e.clientX - startX;
        originY = e.clientY - startY;
        updateTransform();
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
        img.style.cursor = "grab";
    });

    window[`zoomIn_${imageId}`] = function () {
        scale *= 1.2;
        updateTransform();
    };

    window[`zoomOut_${imageId}`] = function () {
        scale *= 0.8;
        updateTransform();
    };

    window[`resetView_${imageId}`] = function () {
        scale = 1;
        originX = 0;
        originY = 0;
        updateTransform();
    };

    window[`changeFloor_${imageId}`] = function (src) {
        img.src = src;
        window[`resetView_${imageId}`]();
    };
}

// Initialize both maps
setupMap("campusMap");
setupMap("etcMap");