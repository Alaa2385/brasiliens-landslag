const faktaKnapp = document.querySelector("#faktaBtn");
const faktaText = document.querySelector("#fakta-text");
//hämtar knappen och texten från startsidan

const fakta = [
    "Brasilien har vunnit VM 5 gånger, mest av alla länder.",
    "Brasilien har varit med i alla VM sedan 1930.",
    "Brasilien vann sitt första VM i Sverige 1958.",
    "Pelé är den enda spelaren som har vunnit 3 VM.",
    "De fem stjärnorna på tröjan är för de fem VM-gulden."
];
//en lista med fakta

if (faktaKnapp) {
    faktaKnapp.addEventListener("click", () => {
        const slump = Math.floor(Math.random() * fakta.length);
        faktaText.textContent = fakta[slump];
    });
}
//visar ett slumpat faktum från listan när man trycker på knappen
//if gör att koden bara körs på sidan där knappen finns


const forlustKnapp = document.querySelector("#forlustBtn");
const forlustRuta = document.querySelector(".forlust-ruta");
//hämtar knappen och rutan från historia sidan

if (forlustKnapp) {
    forlustKnapp.addEventListener("click", () => {
        const visas = forlustRuta.hidden;
        forlustRuta.hidden = !visas;
        forlustKnapp.setAttribute("aria-expanded", String(visas));
        forlustKnapp.textContent = visas ? "Dölj förlusterna" : "Visa förlusterna";
    });
}
//växlar mellan att dölja och visa rutan när man trycker på knappen
