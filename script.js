let formulaire = document.querySelector("#formulaire")
let ma_tache = document.querySelector("#ma_tache")
let erreur = document.querySelector("#erreur")
let compteur = document.querySelector("#compteur")
let liste = document.querySelector("#liste")
let boutton_toutes = document.querySelector("#toutes")
let boutton_en_cours = document.querySelector("#en_cours")
let boutton_terminee = document.querySelector("#terminees")

let taches = []
let filtres = "toutes"

function afficher_liste() {

    liste.innerHTML = ""

    let nb_en_cours = taches.filter(function(tache) {
        return tache.terminee === false
    })
    compteur.textContent = nb_en_cours.length + " tâche(s) en cours"

    taches.forEach(function(tache, index) {
        if (filtres === "en_cours" && tache.terminee === true) return
        if (filtres === "terminees" && tache.terminee === false) return

        let li = document.createElement("li")
        li.textContent = tache.texte
        
        let bouton_supprimer = document.createElement("button")
        bouton_supprimer.textContent = "Supprimer"
        bouton_supprimer.classList.add("bouton_supprimer")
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
        bouton_terminee.classList.add("bouton_terminee")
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


boutton_toutes.addEventListener("click", function() {
    filtres = "toutes"
    afficher_liste()
})
boutton_en_cours.addEventListener("click", function() {
    filtres = "en_cours"
    afficher_liste()
})
boutton_terminee.addEventListener("click", function() {
    filtres = "terminees"
    afficher_liste()
})