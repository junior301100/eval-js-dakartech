let formulaire = document.querySelector("#formulaire")
let ma_tache = document.querySelector("#ma_tache")
let erreur = document.querySelector("#erreur")
let compteur = document.querySelector("#compteur")
let liste = document.querySelector("#liste")

let taches = []

function afficher_liste() {

    liste.innerHTML = ""
    
    taches.forEach(function(tache , index) {
        let li = document.createElement("li")
        li.textContent = tache.texte

        let bouton_supprimer = document.createElement("button")
        bouton_supprimer.textContent = "Supprimer"
        bouton_supprimer.addEventListener("click", function() {
            taches.splice(index, 1)
            afficher_liste()
        })
        li.appendChild(bouton_supprimer)
        if (tache.terminee === true) {
            li.style.textDecoration = "line-through"
        }

        let bouton_terminee = document.createElement("button")
        bouton_terminee.textContent = "Terminee"
        bouton_terminee.addEventListener("click", function() {
            taches[index].terminee = true
            afficher_liste()
        })
        li.appendChild(bouton_terminee)

        liste.appendChild(li)
    })
}

formulaire.addEventListener("submit", function(event) {
    event.preventDefault()

    if (ma_tache.value === "") {
        erreur.textContent = "veuillez saisir une tache"


    } else {
        erreur.textContent = ""

        taches.push({ texte: ma_tache.value, terminee: false })
        afficher_liste()

        ma_tache.value = ""
    }
})