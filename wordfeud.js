const dropZone = document.querySelector("#dropZone");
const poeng = document.querySelector("#poeng");
const dragLetters = document.querySelectorAll(".dragLetters")

// Lager Wordfeud-brett med en for-loop
for (let i=0; i<16; i++) {
dropZone.innerHTML += `
    <div class="ruter"></div>`}
const ruter = dropZone.querySelectorAll(".ruter");

// Ta opp brikke og starte dataoverføring
function startDraggingLetter(evt) {
   evt.dataTransfer.setData("text", evt.target.id);
}

// Lov til å droppe bokstaver på brettet, men ikke oppå andre bokstaver
function allowDroppingLetter(evt) {
    const me = evt.target;
    if(me.className === "ruter" && me.children.length === 0) {
        evt.preventDefault();
    }   
}

// Bokstavene droppes på brettet (dataoverføring)
function dropLetter (evt) {
    evt.preventDefault();
   
    const idDraggingLetter = evt.dataTransfer.getData("text");
    const draggingLetter = document.getElementById(idDraggingLetter);
    // Ignorer drop av annet enn brikker (f.eks. markert tekst fra siden)
    if (!draggingLetter || !draggingLetter.classList.contains("dragLetters")) {
        return;
    }
    evt.target.appendChild(draggingLetter);

    const inpPoint = dropZone.querySelectorAll(".dragLetters");
    let sum = 0;
    for (let i=0; i<inpPoint.length; i++) {
        const valg = Number(inpPoint[i].dataset.points);
        sum += valg;
    }
    poeng.innerText = `Du har nå ${sum} poeng`;
}

for (const letter of dragLetters) {
    letter.addEventListener("dragstart", startDraggingLetter);
}

// Hver rute blir til en dropzone
for (const rute of ruter) {
    rute.addEventListener("dragover", allowDroppingLetter);
    rute.addEventListener("drop", dropLetter);
}