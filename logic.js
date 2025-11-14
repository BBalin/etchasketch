const container = document.getElementById("container"); 
const resetBtn = document.getElementById("reset-btn");

for (let i=0; i < 256; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("divBox");

    newDiv.addEventListener("mouseover", function () {
        newDiv.style.backgroundColor = "black";
    });
    container.appendChild(newDiv);
   
};

let grid = 16;

resetBtn.addEventListener("click", function() {
    const askGrid = prompt("Choose your grid size.");
    let total = askGrid * askGrid;
     if(askGrid < 0 || askGrid > 100) {
        alert("Please use a real number between 16-100");
     } else {
        function makeGrid(total) {
            for (let i = 16; i < total; i++) {
                const newGrid = document.createElement("div");

                newGrid.addEventListener("mouseover", function () {
                    newGrid.style.backgroundColor = "black"

                    container.appendChild(newGrid);

                    makeGrid(total);
                })
            }

        }
     }
})




