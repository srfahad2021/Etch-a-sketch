const board = document.getElementById("sketch-board");
const sizeSlider = document.getElementById("sizeSlider");
const sizeValue = document.getElementById("sizeValue");
const blackBtn = document.getElementById("black-btn");
const rainbowBtn = document.getElementById("rainbow-btn");
const eraseBtn = document.getElementById("erase-btn");
const clearBtn = document.getElementById("clear-btn");

let currentMode = "black";
let currentSize = 16;
let isDrawing = false;

document.body.onmousedown = () => (isDrawing = true);
document.body.onmouseup = () => (isDrawing = false);

function createGrid(size){
    board.innerHTML='';
    board.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    board.style.gridTemplateRows = `repeat(${size}, 1fr)`;
    for(let i = 0; i < size * size; i++){
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.addEventListener("mouseover", changeColor);
        cell.addEventListener("mousedown", changeColor);
        board.appendChild(cell);
    }
}

function changeColor(e){
    if(e.type === 'mouseover' && !isDrawing){
        return;
    }

    if (currentMode === 'black') {
        e.target.style.backgroundColor = '#000000';
    } else if (currentMode === 'rainbow') {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    } else if (currentMode === 'erase') {
        e.target.style.backgroundColor = '#ffffff';
    }
}

function updateModeSelection(newMode) {
    currentMode = newMode;
    blackBtn.classList.remove('active');
    rainbowBtn.classList.remove('active');
    eraseBtn.classList.remove('active');

    if (newMode === 'black') blackBtn.classList.add('active');
    if (newMode === 'rainbow') rainbowBtn.classList.add('active');
    if (newMode === 'erase') eraseBtn.classList.add('active');
}


blackBtn.onclick = () => updateModeSelection('black');
rainbowBtn.onclick = () => updateModeSelection('rainbow');
eraseBtn.onclick = () => updateModeSelection('erase');
clearBtn.onclick = () => createGrid(currentSize);

sizeSlider.oninput = (e) => {
    currentSize = e.target.value;
    sizeValue.textContent = `${currentSize} x ${currentSize}`;
    createGrid(currentSize);
};


createGrid(currentSize);