const SIZE = 5;
const MINES = 5;

let board = [];
let gameOver = false;
let time = 0;
let timer = null;
let started = false;

const boardEl = document.getElementById("board");
const message = document.getElementById("message");

init();

function init(){
    board = [];
    message.textContent = "Խաղը Սկսվեց";
    boardEl.innerHTML = "";
    gameOver = false;

    time = 60;
    started = false;

    document.getElementById("timer").textContent = `ՈՒնեք 60 վրկ.`;
    

    for(let i = 0; i < SIZE * SIZE; i++){
        board.push({
            mine:false,
            revealed: false,
            count: 0
        });
    };

    placeMines();
    calculateNumbers();
    render();
    
};

function startTimer() {
    if (started) return;

    started = true;
    time = 60;

    timer = setInterval((cell, index) => {
        time--;
        if(time === 0){
            boardEl.children[index] = "💣"
            placeAllMines()
            gameOver = true;
            clearInterval(timer)
        };

        

        document.getElementById("timer").textContent =
            `Մնաց ${time} վրկ.`;
    }, 1000);
}

function placeMines(){
    let placed = 0;
    while(placed < MINES){
        let index = Math.floor(Math.random() * board.length);
        if(!board[index].mine){
            board[index].mine = true;
            placed++
        };
    };
};

function calculateNumbers(){
    for(let i = 0; i < board.length; i++){
        if(board[i].mine) continue;

        let neighbors = getNeighbors(i);
        board[i].count = neighbors.filter(n => board[n].mine).length;
    };
};

function render(){
    board.forEach((cell, index) =>{
        const btn = document.createElement("button");
        btn.className = "cell";
        btn.onclick = () => reveal(index);
        boardEl.appendChild(btn);
    });
};

function reveal(index){
    if(gameOver)return;
    const cell = board[index];
    const btn = boardEl.children[index];

    if(cell.revealed) return;

    startTimer();

    cell.revealed = true;
    btn.classList.add("revealed");

    if(cell.mine){
        message.textContent =`Դուք Պարտվեցիք`;
        btn.textContent = "💣";
        clearInterval(timer)
        gameOver = true;
        placeAllMines();
        return;
    };

    if(cell.count > 0){
        btn.textContent = cell.count;
    };

    checkWin();
};

function placeAllMines(){
    board.forEach((cell, index) =>{
        if(cell.mine){
            boardEl.children[index].textContent = "💣";
        };
    });
};

function checkWin(){
    const safeCells = SIZE * SIZE - MINES;
    const revealedSafe = board.filter(c => c.revealed && !c.mine).length;

    if(safeCells === revealedSafe){
        clearInterval(timer)
        
        message.textContent =`Դուք Հաղթեցիք`;
        gameOver = true;
    };
    
};

function getNeighbors(index){
    const neighbors = [];
    const row = Math.floor(index / SIZE);
    const col = index % SIZE;

    for(let r = -1; r <= 1; r++){
        for(let c = -1; c <= 1; c++){
            if(r === 0 && c === 0)continue;
            const nr = row + r;
            const nc = col + c;

            if(nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE){
                neighbors.push(nr * SIZE +nc);
            };
        };
    };

    return neighbors;
};

function restart(){
    clearInterval(timer)
    document.getElementById("timer").textContent = ""
    init()
}