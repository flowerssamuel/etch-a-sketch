const container = document.querySelector("#container");

let createDivs = () => {
    for (let i = 0; i < 265; i++) {
        const div = document.createElement("div");
        div.classList.add("tile");
        container.appendChild(div);
    };
};

createDivs();
