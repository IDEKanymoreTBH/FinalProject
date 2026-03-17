let markers = []; //Markers For Stuff
const ctx = document.getElementById("Image").getContext("2d"); //AKA CanvasRenderingContext2D
ctx.scale((window.devicePixelRatio || 1), (window.devicePixelRatio || 1)); //Just Trying To Help :)
const mapImage = new Image();
mapImage.src = "SomethingIDK.png";
mapImage.onload = () => {
    document.getElementById("Image").width = mapImage.naturalWidth;
    document.getElementById("Image").height = mapImage.naturalHeight;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(mapImage, 0, 0);
}
//This Function Draws Everything Related To The Markers
function drawAll(markerImage) {
    markers.forEach((marker) => {
        ctx.drawImage(markerImage, marker.sx, marker.sy, marker.sw, marker.sh, marker.dx, marker.dy, marker.dw, marker.dh);
    });
}
//This Function Shows Everything Related To Immigration
function showImmigrationMarkers(toShow) {
    let markerImage = new Image();
    markerImage.src = "markers.png";
    if(toShow) {
        markers.push({id: "immigration", sx: 0, sy: 0, sw: 5, sh: 7, dx: 900, dy: 220, dw: 10, dh: 14});
        markers.push({id: "immigration", sx: 7, sy: 0, sw: 8, sh: 7, dx: 85, dy: 305, dw: 10, dh: 14});
        markers.push({id: "immigration", sx: 18, sy: 0, sw: 5, sh: 4, dx: 785, dy: 200, dw: 20, dh: 14});
        markers.push({id: "immigration", sx: 26, sy: 0, sw: 4, sh: 7, dx: 937, dy: 180, dw: 14, dh: 25});
        markerImage.onload = () => {
            ctx.drawImage(markerImage, 0, 0, 5, 7, 900, 220, 10, 14);
            ctx.drawImage(markerImage, 8, 0, 7, 7, 85, 305, 10, 14)
            ctx.drawImage(markerImage, 18, 0, 5, 4, 785, 200, 20, 14);
            ctx.drawImage(markerImage, 26, 0, 4, 7, 937, 180, 14, 25);
        }
    }
    else {
        markers = markers.filter(marker => marker.id !== "immigration");
        ctx.clearRect(0, 0, document.getElementById("Image").width, document.getElementById("Image").height);
        ctx.drawImage(mapImage, 0, 0);
        markerImage.onload = () => {
            drawAll(markerImage);
        }
    }
}
//eDvRpiQwCyScURm../';,,.-NuviwdMogns
function showReconstructionMarkers(toShow) {
    let markerImage = new Image();
    let markersLoaded = false;
    markerImage.src = "markers.png";
    if(toShow) {
        isCheck1Pressed.checked = false;
        isCheck3Pressed.checked = false;
        showImmigrationMarkers(false);
        showIndustrialMarkers(false);
        document.getElementById("Change").style.display = "block";
        mapImage.src = "SomethingIDK2.png";
        mapImage.onload = () => {
            ctx.drawImage(mapImage, 0, 0);
            markers.push({id: "recon", sx: 0, sy: 10, sw: 6, sh: 7, dx: 750, dy: 180, dw: 20, dh: 28});
            markers.push({id: "recon", sx: 0, sy: 10, sw: 6, sh: 7, dx: 800, dy: 220, dw: 20, dh: 28});
            markers.push({id: "recon", sx: 0, sy: 10, sw: 6, sh: 7, dx: 890, dy: 200, dw: 20, dh: 28});
            markers.push({id: "recon", sx: 0, sy: 10, sw: 6, sh: 7, dx: 660, dy: 180, dw: 20, dh: 28});
            markerImage.onload = () => {
                markersLoaded = true;
                ctx.drawImage(markerImage, 0, 10, 6, 7, 750, 180, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 800, 220, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 890, 200, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 660, 180, 20, 28);
            }
            if(!markersLoaded) {
                ctx.drawImage(markerImage, 0, 10, 6, 7, 750, 180, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 800, 220, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 890, 200, 20, 28);
                ctx.drawImage(markerImage, 0, 10, 6, 7, 660, 180, 20, 28);
            }
        }
    }
    else {
        document.getElementById("Change").style.display = "none";
        markers = markers.filter(marker => marker.id !== "recon");
        ctx.clearRect(0, 0, document.getElementById("Image").width, document.getElementById("Image").height);
        mapImage.src = "SomethingIDK.png";
        mapImage.onload = () => ctx.drawImage(mapImage, 0, 0);
        markerImage.onload = () => {
            drawAll(markerImage);
        }
    }
}
function showIndustrialMarkers(toShow) {
    let markerImage = new Image();
    let railImage = new Image();
    let railsLoaded = false;
    railImage.src = "Rails.png";
    markerImage.src = "markers.png";
    if(toShow) {
        markers.push({id: "industrial", sx: 9, sy: 9, sw: 15, sh: 12, dx: 0, dy: 0, dw: 100, dh: 100});
        markers.push({id: "industrial", sx: 9, sy: 9, sw: 16, sh: 14, dx: 937, dy: 175, dw: 25, dh: 25});
        markers.push({id: "industrial", sx: 9, sy: 9, sw: 16, sh: 14, dx: 875, dy: 225, dw: 25, dh: 25});
        markers.push({id: "industrial", sx: 9, sy: 9, sw: 16, sh: 14, dx: 640, dy: 125, dw: 100, dh: 100});
        markers.push({id: "industrial", sx: 9, sy: 9, sw: 16, sh: 14, dx: 640, dy: 225, dw: 100, dh: 100});
        markers.push({id: "industrial", sx: 33, sy: 0, sw: 6, sh: 7, dx: 750, dy: 200, dw: 25, dh: 50});
        markers.push({id: "industrial", sx: 33, sy: 0, sw: 6, sh: 7, dx: 750, dy: 200, dw: 25, dh: 50});
        railImage.onload = () => {
            railsLoaded = true;
            ctx.drawImage(railImage, 50, 0, 1050, 600);
        }
        markerImage.onload = () => {
            ctx.drawImage(markerImage, 9, 9, 16, 14, 937, 175, 25, 25);
            ctx.drawImage(markerImage, 9, 9, 16, 14, 875, 225, 25, 25);
            ctx.drawImage(markerImage, 9, 9, 16, 14, 640, 125, 25, 25);
            ctx.drawImage(markerImage, 9, 9, 16, 14, 640, 225, 25, 25);
            ctx.drawImage(markerImage, 9, 9, 16, 14, 875, 225, 25, 25);
            ctx.drawImage(markerImage, 33, 0, 6, 7, 750, 200, 25, 50);
            ctx.drawImage(markerImage, 33, 0, 6, 7, 800, 200, 25, 50);
        }
    }
    else {
        markers = markers.filter((marker) => marker.id !== "industrial");
        ctx.clearRect(0, 0, document.getElementById("Image").width, document.getElementById("Image").height);
        ctx.drawImage(mapImage, 0, 0);
        drawAll(markerImage);
    }
}
const isCheck1Pressed = document.getElementById("check1");
const isCheck2Pressed = document.getElementById("check2");
const isCheck3Pressed = document.getElementById("check3");
isCheck1Pressed.addEventListener("change", () => {
    if(isCheck1Pressed.checked) {
        showImmigrationMarkers(true);
    }
    else {
        showImmigrationMarkers(false);
    }
});
isCheck2Pressed.addEventListener("change", () => {
    if(isCheck2Pressed.checked) {
        showReconstructionMarkers(true);
    }
    else {
        showReconstructionMarkers(false);
    }
});
isCheck3Pressed.addEventListener("change", () => {
    if(isCheck3Pressed.checked) {
        showIndustrialMarkers(true);
    }
    else {
        showIndustrialMarkers(false);
    }
});
