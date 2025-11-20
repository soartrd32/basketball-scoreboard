let score1 = document.getElementById("score1")
let score2 = document.getElementById("score2")
let homeScore = 0
let guestScore = 0

function add1PointsHome() {
    homeScore += 1
    score1.textContent = homeScore
}

function add2PointsHome() {
    homeScore += 2
    score1.textContent = homeScore
}

function add3PointsHome() {
    homeScore += 3
    score1.textContent = homeScore
}

function add1PointsGuest() {
    guestScore += 1
    score2.textContent = guestScore
}

function add2PointsGuest() {
    guestScore += 2
    score2.textContent = guestScore
}

function add3PointsGuest() {
    guestScore += 3
    score2.textContent = guestScore
}

function newGame() {
    score1.textContent = 0
    score2.textContent = 0
    homeScore = 0
    guestScore = 0 
}

