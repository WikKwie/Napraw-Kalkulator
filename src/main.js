import './style.css';
const inputA = document.getElementById('valA');
const inputB = document.getElementById('valB');
const btn = document.getElementById('calcBtn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  // --- POCZĄTEK MIEJSCA DO NAPRAWY ---

  // Pobieramy wartości z pól input
  let valA = inputA.value; // Zawsze zwraca string!
  let valB = inputB.value; // Zawsze zwraca string!

  // Problem: Konkatenacja stringów (np. "10" + "5" = "105")
  let suma = parseInt(valA) + parseInt(valB);

  // --- KONIEC MIEJSCA DO NAPRAWY ---

  result.innerHTML = 'Wynik: ' + suma;
});
