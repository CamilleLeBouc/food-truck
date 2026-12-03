function afficheRecette() {
	let affichage = document.getElementById("recette-classic")
	let bouton = document.getElementById("btn-classic")

	// si la recette est déjà affichée, on l'efface
	if (affichage.innerHTML != "") {
		affichage.innerHTML = ""
		bouton.textContent = "Afficher la recette"
		return
	}

	// création de la liste
	const liste = document.createElement("ul")
	const etapes = ["Steak", "Cheddar", "Sauce, salade et tomate"]

	for (let index = 0; index < etapes.length; index++) {
		const item = document.createElement("li")
		item.textContent = etapes[index]
		liste.appendChild(item)
	}

	affichage.appendChild(liste)
	bouton.textContent = "Effacer la recette"

	// modifier le css en js
	affichage.style.color = "white"
	affichage.style.fontSize = "20px"
	liste.style.paddingLeft = "20px"
	liste.style.fontSize = "20px" // ton menu.css met les ul à 0
}

// gestion de l'évènement click
document.getElementById("btn-classic").addEventListener("click", afficheRecette)
