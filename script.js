const container = document.querySelector("#container");
const btn = document.querySelector("#newPad");


function createSketch(grids){
    let squares = 16;
    
    for(i = 1; i <= (squares * squares); ++i){
        let gridRow = document.createElement("div");
        gridRow.classList.add("column");
        container.appendChild(gridRow);
    }   
}

createSketch();


