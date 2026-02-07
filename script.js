const container = document.querySelector("#container");

for(i = 1; i <= 16; ++i){
    let gridRow = document.createElement("div");
    gridRow.classList.add("column");
    container.appendChild(gridRow);
}



