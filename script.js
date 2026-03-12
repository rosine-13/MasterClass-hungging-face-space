function analyser(){

let texte = document.getElementById("text").value.toLowerCase();

let resultat = "";

if(texte.includes("aime") || texte.includes("bon") || texte.includes("super")){

resultat = "😊 Sentiment positif";

}

else if(texte.includes("mauvais") || texte.includes("hate") || texte.includes("terrible")){

resultat = "😡 Sentiment négatif";

}

else{

resultat = "😐 Sentiment neutre";

}

document.getElementById("resultat").innerText = resultat;

}