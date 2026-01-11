let rekeningen = [
  { naam: "Sparen", nummer: "NLBANK67", saldo: 128 },
  { naam: "Betalen", nummer: "NLBANK67", saldo: 90 }
];

function toonDashboard() {
  const dashboard = document.getElementById("dashboard");
  dashboard.innerHTML = "";
  rekeningen.forEach((rek) => {
    dashboard.innerHTML += `
      <div class="rekening">
        <p><strong>${rek.naam}</strong> (${rek.nummer})</p>
        <p>Saldo: <span class="saldo">€${rek.saldo}</span></p>
      </div>
    `;
  });
}

document.getElementById("rekeningForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const naam = document.getElementById("naam").value;
  const nummer = document.getElementById("nummer").value;
  const saldo = parseFloat(document.getElementById("saldo").value);

  rekeningen.push({ naam, nummer, saldo });
  toonDashboard();
  this.reset();
});

toonDashboard();
