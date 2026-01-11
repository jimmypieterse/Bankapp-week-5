
let saldo = 900;

document.getElementById("saldoDisplay").textContent = saldo;

document.getElementById("transferForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("amount").value);
    const toAccount = document.getElementById("toAccount").value;
    const errorMessage = document.getElementById("errorMessage");
    const successMessage = document.getElementById("successMessage");

    errorMessage.textContent = "";
    successMessage.classList.add("hidden");

    // bedrag moet positief zijn
    if (amount <= 0) {
        errorMessage.textContent = "Voer een geldig bedrag in.";
        return;
    }

    // saldo check
    if (amount > saldo) {
        errorMessage.textContent = "Onvoldoende saldo voor deze transactie.";
        return;
    }

    // rekeningnummer check
    if (toAccount.length < 10) {
        errorMessage.textContent = "Voer een geldig rekeningnummer in.";
        return;
    }

    // Transactie uitvoeren
    saldo -= amount;

    // Saldo bijwerken op scherm
    document.getElementById("saldoDisplay").textContent = saldo;

    // Succesbericht tonen
    successMessage.classList.remove("hidden");
});

