// 1. Récupérer les éléments HTML
const priceInput = document.getElementById("price");
const rateSelect = document.getElementById("rate");
const calculateButton = document.getElementById("calculate-button");
const resultElement = document.getElementById("result");

// 2. Fonction pour calculer la TVA
function calculateTax(price, rate) {
    return price * rate;
}

// 3. Fonction pour calculer le prix TTC
function calculatePriceInclTax(price, rate) {
    const tax = calculateTax(price, rate);
    return price + tax;
}

// 4. Écouter le clic sur le bouton
calculateButton.addEventListener("click", function () {

    const price = Number(priceInput.value);
    const rate = Number(rateSelect.value);

    // Vérifier le prix
    if (price <= 0 || priceInput.value === "") {
        resultElement.textContent = "Veuillez entrer un prix valide.";
        return;
    }

    // Calculer les montants
    const tax = calculateTax(price, rate);
    const total = calculatePriceInclTax(price, rate);

    // Afficher le résultat
    resultElement.textContent =
        "Montant de la TVA : " + tax.toFixed(2) + " € | Prix TTC : " + total.toFixed(2) + " €";
});