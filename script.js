let griglia = document.getElementById("griglia");
let tabellone = []; // array per tenere traccia di dove sono stati inseriti i dischi
let messaggio = document.getElementById("messaggio");

document.getElementById("inizia").addEventListener("click", turno);

const colonne = 7;
const righe = 6;


// turno iniziale
let turnoCorrente = "";
let giocoAttivo = true;

function creaGriglia() {
    griglia.innerHTML = ""; //pulisco la griglia
    // ciclo creazione bottoni per inserimento dischi 
    let rigaBottoni = document.createElement("tr");

    for (let i = 0; i < colonne; i++) {
        let cella = document.createElement("td"); // creo la cella dove sarà presente il bottone
        let btn = document.createElement("button"); // creo un bottone

        btn.textContent = "↓";
        btn.dataset.colonna = i; // dataset mi permette di memorizzare a quale colonna appartiene il bottone
        btn.addEventListener("click", () => inserisciDisco(i));

        cella.append(btn); // aggiungo il bottone alla cella
        rigaBottoni.append(cella); // aggiungo la cella alla riga dei bottoni
    }

    griglia.append(rigaBottoni); // aggiungo la riga bottoni alla griglia

    for (let r = 0; r < righe; r++) {
        let riga = document.createElement("tr");
        for (let c = 0; c < colonne; c++) {
            let cella = document.createElement("td");
            cella.dataset.colonna = c; // opzionale: utile per aggiornare il colore dopo l'inserimento
            riga.append(cella);
        }
        griglia.append(riga);
    }

    // inizializzazione tabellone
    tabellone = [];
    for (let c = 0; c < colonne; c++) {
        let colonna = [];
        for (let r = 0; r < righe; r++) {
            colonna.push(""); // spazio vuoto
        }
        tabellone.push(colonna);
    }
}

function turno() {
    giocoAttivo = true;
    if (Math.floor(Math.random() * 2) === 0) turnoCorrente = "R";
    else turnoCorrente = "G";

    if (turnoCorrente === "R") messaggio.textContent = "Inizia il giocatore Rosso";
    else messaggio.textContent = "Inizia il giocatore Giallo";

    creaGriglia();
}

// funzione di verifica risultato
function verificaRisultato() {
    // 1. verifico che il tabellone non sia pieno, quindi che la partita sia terminata in pareggio
    let pareggio = true; // supponiamo che sia pieno

    for (let c = 0; c < colonne; c++) {
        for (let r = 0; r < righe; r++) {
            if (tabellone[c][r] === "") {
                pareggio = false;
                break;
            }
        }
        if (!pareggio) break;
    }

    let vittoriaRossa = false;
    let vittoriaGialla = false;

    // funzione di supporto
    function controlla(colore) {

        for (let r = 0; r < righe; r++) {
            for (let c = 0; c < colonne - 3; c++) {
                if (tabellone[c][r] === colore && tabellone[c + 1][r] === colore && tabellone[c + 2][r] === colore && tabellone[c + 3][r] === colore) {
                    return true;
                }
            }
        }

        for (let c = 0; c < colonne; c++) {
            for (let r = 0; r < righe - 3; r++) {
                if (tabellone[c][r] === colore && tabellone[c][r + 1] === colore && tabellone[c][r + 2] === colore && tabellone[c][r + 3] === colore) {
                    return true;
                }
            }
        }

        for (let c = 0; c < colonne - 3; c++) {
            for (let r = 0; r < righe - 3; r++) {
                if (tabellone[c][r] === colore && tabellone[c + 1][r + 1] === colore && tabellone[c + 2][r + 2] === colore && tabellone[c + 3][r + 3] === colore) {
                    return true;
                }
            }
        }

        for (let c = 0; c < colonne - 3; c++) {
            for (let r = 3; r < righe; r++) {
                if (tabellone[c][r] === colore && tabellone[c + 1][r - 1] === colore && tabellone[c + 2][r - 2] === colore && tabellone[c + 3][r - 3] === colore) {
                    return true;
                }
            }
        }
        return false;
    }

    vittoriaRossa = controlla("R");
    if (vittoriaRossa) {
        messaggio.textContent = "Ha vinto il Rosso!";
        giocoAttivo = false;
    }

    vittoriaGialla = controlla("G");
    if (vittoriaGialla) {
        messaggio.textContent = "Ha vinto il Giallo!";
        giocoAttivo = false;
    }

    if (!vittoriaRossa && !vittoriaGialla && pareggio) {
        messaggio.textContent = "Pareggio!";
        giocoAttivo = false;
    }
}

// funzione inserimento disco
function inserisciDisco(colonna) {
    if (!giocoAttivo) return;

    let rigaLibera = -1;
    for (let r = righe - 1; r >= 0; r--) {
        if (tabellone[colonna][r] == "") {
            rigaLibera = r;
            break;
        }
    }

    if (rigaLibera == -1) {
        messaggio.textContent = "Colonna piena!";
        return;
    }

    let riga = rigaLibera + 1;
    let cella = griglia.rows[riga].cells[colonna];

    tabellone[colonna][rigaLibera] = turnoCorrente;
    if (turnoCorrente == "R") {
        cella.style.backgroundColor = "red";
        turnoCorrente = "G";
    } else {
        cella.style.backgroundColor = "yellow";
        turnoCorrente = "R";
    }

    verificaRisultato();
}


