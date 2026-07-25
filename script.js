const mapa = [

    "###############",
    "#.............#",
    "#.#####.#####.#",
    "#.............#",
    "#.###.###.###.#",
    "#.............#",
    "###.#.###.#.###",
    "#.............#",
    "#.###.#.#.###.#",
    "#.....#.#.....#",
    "#.#####.#####.#",
    "#.............#",
    "#.###.###.###.#",
    "#.............#",
    "###############"

];

const game = document.getElementById("game");
const scoreTxt = document.getElementById("score");

let score = 0;

let player = {
    x: 1,
    y: 1
};

function desenhar() {

    game.innerHTML = "";

    for (let y = 0; y < mapa.length; y++) {

        for (let x = 0; x < mapa[y].length; x++) {

            const div = document.createElement("div");

            div.classList.add("cell");

            let c = mapa[y][x];

            if (c == "#")
                div.classList.add("wall");

            if (c == ".")
                div.classList.add("food");

            if (player.x == x && player.y == y)
                div.classList.add("player");

            game.appendChild(div);

        }

    }

}

function mover(dx, dy) {

    let nx = player.x + dx;
    let ny = player.y + dy;

    if (mapa[ny][nx] == "#")
        return;

    player.x = nx;
    player.y = ny;

    if (mapa[ny][nx] == ".") {

        score++;

        scoreTxt.textContent = score;

        let linha = mapa[ny];

        mapa[ny] = linha.substring(0, nx) + " " + linha.substring(nx + 1);

    }

    desenhar();

}

document.addEventListener("keydown", (e) => {

    switch (e.key) {

        case "ArrowUp":
            mover(0, -1);
            break;

        case "ArrowDown":
            mover(0, 1);
            break;

        case "ArrowLeft":
            mover(-1, 0);
            break;

        case "ArrowRight":
            mover(1, 0);
            break;

    }

});

document.getElementById("theme").onclick = () => {

    document.body.classList.toggle("dark");

}

desenhar();
