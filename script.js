const tile = Array.from(document.querySelectorAll(".tile"))
const playerDisplay = document.querySelector(".display-player")
const announcer = document.querySelector(".announcer")
const resetButton = document.querySelector("#reset")

let board = ['', '', '', '', '', '', '', '', '']
let playerCurrent = "X"
let isGameActive = true
let PLAYERX_WON = 'PLAYERX_WON'
let PLAYERO_WON = 'PLAYERO_WON'
let TIE = 'TIE'

/*

[0], [1], [2],
[3], [4], [5],
[6], [7], [8]

*/

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]


//payman ? gorc1 : gorc2
function handleResultValidation() {
    let roundWon = false
    for (let i = 0; i <= 7; i++) {
        let winCondition = winningConditions[i]
        let a = board[winCondition[0]]
        let b = board[winCondition[1]]
        let c = board[winCondition[2]]
        if (a === '' || b === '' || c === '') {
            continue
        }
        if (a === b && b === c) {
            roundWon = true
            break
        }
    }
    if (roundWon) {
        announce(playerCurrent === "X" ? PLAYERX_WON : PLAYERO_WON)
        isGameActive = false
        return
    }
    if (!board.includes('')) {
        announce(TIE)
    }
}

const announce = (type) => {
    switch (type) {
        case PLAYERO_WON:
            announcer.innerHTML = 'Player <span class="playerO">O</span> won'
            break

        case PLAYERX_WON:
            announcer.innerHTML = 'Player <span class="playerX">X</span> won'
            break
        case TIE:
            announcer.innerHTML = 'Tie'
    }
    announcer.classList.remove("hide")
}

const isValidAction = (tile) => {
    if (tile.innerText == "X" || tile.innerText == "O") {
        return false
    }
    return true
}

const updateBoard = (index) => {
    board[index] = playerCurrent
}

const changePlayer = () => {
    playerDisplay.classList.remove(`player${playerCurrent}`)
    playerCurrent = playerCurrent === "X" ? "O" : "X"
    playerDisplay.innerText = playerCurrent
    playerDisplay.classList.add(`player${playerCurrent}`)
}

const userAction = (tile, index) => {
    if (isValidAction(tile)&&isGameActive) {
        tile.innerText=playerCurrent
        tile.classList.add(`player${playerCurrent}`)
        updateBoard(index)
        handleResultValidation()
        changePlayer()
    }
}

const resetBoard = () => {
    board = ['', '', '', '', '', '', '', '', '']
    isGameActive = true
    announcer.classList.add("hide")
    if (playerCurrent==="O") {
        changePlayer()
    }
    tile.forEach(tile=>{
        tile.innerText=""
        tile.classList.remove("playerX")
        tile.classList.remove("playerO")
    })
}

tile.forEach((tile,index)=>{
    tile.addEventListener("click", ()=>userAction(tile,index))
})

resetButton.addEventListener("click",resetBoard)