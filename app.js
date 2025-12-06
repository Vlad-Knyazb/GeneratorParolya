// --------------------------- HomeWork ------------------------------


const codeContainer = document.getElementById('codeContainer');
const generateBtn = document.getElementById('generateBtn');
const refreshBtn = document.getElementById('refreshBtn');


function getRandomNumber() {
    return Math.floor(Math.random() * 10);
}


function createDigitBlock() {
    const block = document.createElement('div');
    block.classList.add('code-block');
    return block;
}


function generateCode() {
    codeContainer.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const block = createDigitBlock();
        block.textContent = getRandomNumber();
        codeContainer.appendChild(block);
    }
}


generateBtn.addEventListener('click', generateCode);
refreshBtn.addEventListener('click', generateCode);


window.addEventListener('load', function() {
    const clickEvent = new Event('click');
    generateBtn.dispatchEvent(clickEvent);
});































































































// // ----------------------------------- ClassWork --------------------------------------

// function renderSquare() {
//     // <div class="square"></div>
//     const div = document.createElement("div");
//     div.className = "square";
//     // div.classList.add("square");
//     return div;
// }

// function renderField(size){
//     const container = document.querySelector("#container");
//     container.innerHTML = "";
//     for (let i = 0; i < size; i++) {
//         const cell = renderSquare();
//         container.appendChild(cell);
//     }
// }

// const radioButtons = document.querySelectorAll("input[type=radio]");

// for(const radioBtn of radioButtons) {
//     radioBtn.addEventListener("change", function () {
//         console.log("Size:", radioBtn.value);
//         const size = radioBtn.value;

//         // if (size === "S") {
//         //     renderField(100);
//         // } else if (size === "M") {
//         //     renderField(300);
//         // } else if (size === "L") {
//         //     renderField(500);
//         // }

//         switch(String(size).toUpperCase()) {
//             case "S":
//             // case "s":
//                 renderField(100);
//                 break;
//             case "M":
//             // case "m":
//                 renderField(300);
//                 break;
//             case "L":
//             // case "l":
//                 renderField(500);
//                 break;        
//         }

//     });
// }

// const checkSizeEvent = new Event("change");
// radioButtons[0].dispatchEvent(checkSizeEvent);
// radioButtons[0].checked = true;


// const container = document.querySelector("#container");

// container.addEventListener("mousemove", function (event) {
//     const target = event.target;
//     if(target.classList.contains("square")){
//         target.style.backgroundColor = getRandomColor();

//         setTimeout(function (){
//             target.style.backgroundColor = "#1d1d1d";
//         }, 100); 
//     }
// });

// function getRandomColor(){
//     const colors = ["#e74c3c", "#8e44ad", "#3498db", "#e67e22", "#2ecc71"];
//     const RandomIndex = Math.floor(Math.random() * colors.length);
//     return colors[RandomIndex];
// }


