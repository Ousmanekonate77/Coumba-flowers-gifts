
const denomination = document.getElementById("denomination");
const quantity = document.getElementById("quantity");
const totalAmount = document.getElementById("totalAmount");

// Calcul du montant des billets
function updateTotal() {
    const valeur = Number(denomination.value);
    const nombre = Math.max(
        1,
        Math.min(100, Number(quantity.value) || 1)
    );

    quantity.value = nombre;

    const total = valeur * nombre;

    totalAmount.textContent =
        total.toLocaleString("fr-FR") + " FCFA";
}

denomination.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

updateTotal();

// Menu pour téléphone
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("open");
});

// Fermer le menu après sélection
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("open");
    });
});

// Commandes de bouquets de fleurs
document.querySelectorAll(".order").forEach(function(button) {

    button.addEventListener("click", function() {

        const nom = button.dataset.name;

        const message =
            "Bonjour Coumba Flowers & Gifts 🌹" +
            "\nJe souhaite commander : " + nom +
            "\nMerci de me communiquer les modèles disponibles et les prix.";

        window.open(
            "https://wa.me/22394214920?text=" +
            encodeURIComponent(message),
            "_blank"
        );
    });
});

// Commande de bouquet d'argent
document.getElementById("moneyOrder")
.addEventListener("click", function() {

    const valeur = Number(denomination.value);
    const nombre = Number(quantity.value);
    const couleur = document.getElementById("moneyColor").value;
    const total = valeur * nombre;

    const message =
        "Bonjour Coumba Flowers & Gifts 🌹" +
        "\nJe souhaite commander un bouquet d'argent." +
        "\nValeur de chaque billet : " + valeur + " FCFA" +
        "\nNombre de billets : " + nombre +
        "\nMontant des billets : " +
        total.toLocaleString("fr-FR") + " FCFA" +
        "\nCouleur : " + couleur +
        "\nMerci de me communiquer le prix de confection.";

    window.open(
        "https://wa.me/22394214920?text=" +
        encodeURIComponent(message),
        "_blank"
    );
});
