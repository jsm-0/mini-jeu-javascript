const cible=document.getElementById("cible");
const score=document.getElementById("score");
const temps=document.getElementById("temps");
const message=document.getElementById("message");
const niveau=document.getElementById("niveau");
const btnFacile=document.getElementById("btnFacile");
const btnMoyen=document.getElementById("btnMoyen");
const btnDifficile=document.getElementById("btnDifficile");

let tempsRestant = 20;
let timer;
let niv="facile";
let intervalDeplacement;
let n=1000;
const couleurActive = {
    facile: "#88ff88",
    moyen: "#ffdd55",
    difficile: "#ff5555"
};


btnFacile.addEventListener("click", () => changerNiveau("facile"));
btnMoyen.addEventListener("click", () => changerNiveau("moyen"));
btnDifficile.addEventListener("click", () => changerNiveau("difficile"));

BoutonActif("facile");

cible.addEventListener("click",function1);

demarrerTimer();
déplacerCible();

function changerNiveau(nouveauNiveau) {
    niv = nouveauNiveau;
    niveau.innerHTML = nouveauNiveau;
   BoutonActif(nouveauNiveau);

    if (nouveauNiveau === "facile") {
        n = 1000;
    } else if (nouveauNiveau === "moyen") {
        n = 500;
    } else if (nouveauNiveau === "difficile") {
        n = 200;
    }
    
    clearInterval(intervalDeplacement);
    déplacerCible();
}

function BoutonActif(nouveauNiveau) {
    const boutons = [btnFacile, btnMoyen, btnDifficile];
    boutons.forEach(btn => {
        btn.style.background = "#fcfaff";
        btn.style.color = "#000";
        btn.style.border = "2px solid #2d2c2e";
    });

    let btnActif;
    if (nouveauNiveau === "facile") btnActif = btnFacile;
    else if (nouveauNiveau === "moyen") btnActif = btnMoyen;
    else if (nouveauNiveau === "difficile") btnActif = btnDifficile;

    if (btnActif) {
        btnActif.style.background = couleurActive[nouveauNiveau];
        btnActif.style.color = "#000";
        btnActif.style.border = "2px solid #000";
    }
}

function demarrerTimer() {
    timer = setInterval(() => {
        tempsRestant--;
        temps.innerHTML = tempsRestant;
        if (tempsRestant <= 0) {
            clearInterval(timer);
            clearInterval(intervalDeplacement);
            alert("Temps écoulé !");
            cible.removeEventListener("click", function1);
        }
    }, 1000);
}

function déplacerCible() {
    intervalDeplacement = setInterval(() => {
        cible.style.top = Math.random()*90 + "%";
        cible.style.left = Math.random()*90 + "%";
    }, n);
}

function function1(){
    score.innerHTML = parseInt(score.innerHTML) + 1;
}