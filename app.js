// JavaScript = das VERHALTEN der Seite: Was passiert bei einem Klick?

// 1. Elemente aus dem HTML holen
const formular = document.getElementById("formular");
const eingabe = document.getElementById("eingabe");
const liste = document.getElementById("liste");
const zaehler = document.getElementById("zaehler");
const erledigteLoeschen = document.getElementById("erledigte-loeschen");

// 2. Daten laden: Aufgaben werden im Browser gespeichert (localStorage),
//    damit sie nach einem Neuladen der Seite noch da sind.
let aufgaben = JSON.parse(localStorage.getItem("aufgaben") || "[]");

function speichern() {
  localStorage.setItem("aufgaben", JSON.stringify(aufgaben));
}

// 3. Die Liste auf dem Bildschirm neu zeichnen
function anzeigen() {
  liste.innerHTML = "";

  aufgaben.forEach((aufgabe, index) => {
    const li = document.createElement("li");
    if (aufgabe.erledigt) li.classList.add("erledigt");

    const haken = document.createElement("input");
    haken.type = "checkbox";
    haken.checked = aufgabe.erledigt;
    haken.addEventListener("change", () => {
      aufgaben[index].erledigt = haken.checked;
      speichern();
      anzeigen();
    });

    const text = document.createElement("span");
    text.textContent = aufgabe.text; // textContent schützt vor eingeschleustem HTML

    const loeschen = document.createElement("button");
    loeschen.className = "loeschen";
    loeschen.textContent = "✕";
    loeschen.title = "Aufgabe löschen";
    loeschen.addEventListener("click", () => {
      aufgaben.splice(index, 1);
      speichern();
      anzeigen();
    });

    li.append(haken, text, loeschen);
    liste.append(li);
  });

  const offen = aufgaben.filter((a) => !a.erledigt).length;
  zaehler.textContent = `${offen} offen`;
}

// 4. Auf Benutzeraktionen reagieren
formular.addEventListener("submit", (event) => {
  event.preventDefault(); // verhindert, dass die Seite neu lädt
  const text = eingabe.value.trim();
  if (!text) return;
  aufgaben.push({ text, erledigt: false });
  eingabe.value = "";
  speichern();
  anzeigen();
});

erledigteLoeschen.addEventListener("click", () => {
  aufgaben = aufgaben.filter((a) => !a.erledigt);
  speichern();
  anzeigen();
});

// 5. Beim Start einmal anzeigen
anzeigen();
