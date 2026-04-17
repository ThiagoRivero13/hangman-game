const word = "JAVASCRIPT";
const hiddenWord = [];
let errors = 0;
const usedLettersArray = [];
const lettersBox = document.getElementById("lettersBox");
const hangmanBox = document.getElementById("hangmanBox");
const messageBox = document.getElementById("messageBox");
const usedLetters = document.getElementById("usedLetters");

for (var i = 0; i < word.length; i++) {
    hiddenWord.push("_");
}

hangmanBox.innerHTML = " +---+<br> |   |<br>     |<br>     |<br>     |<br>     |<br>=======";
lettersBox.innerHTML = hiddenWord.join(" ");

function tentar() {
    var l = document.getElementById("inputLetter").value.toUpperCase();
    document.getElementById("inputLetter").value = "";

    if (l == "") {
        messageBox.innerHTML = "digite uma letra";
        return;
    }

    if (usedLettersArray.indexOf(l) >= 0) {
        messageBox.innerHTML = "letra repetida";
        return;
    }

    usedLettersArray.push(l);

    var isCorrect = false;

    for (var q = 0; q < word.length; q = q + 1) {
        if (word[q] == l) {
            hiddenWord[q] = l;
            isCorrect = true;
        }
    }

    if (isCorrect == false) {
        errors++;
    }

    lettersBox.innerHTML = hiddenWord.join(" ");
    usedLetters.innerHTML = "Letras usadas: " + usedLettersArray.join(", ");

    if (errors == 0) {
        hangmanBox.innerHTML = " +---+<br> |   |<br>     |<br>     |<br>     |<br>     |<br>=======";
    }
    if (errors == 1) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br>     |<br>     |<br>     |<br>=======";
    }
    if (errors == 2) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br> |   |<br>     |<br>     |<br>=======";
    }
    if (errors == 3) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br>/|   |<br>     |<br>     |<br>=======";
    }
    if (errors == 4) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br>/|\\  |<br>     |<br>     |<br>=======";
    }
    if (errors == 5) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br>/|\\  |<br>/    |<br>     |<br>=======";
    }
    if (errors == 6) {
        hangmanBox.innerHTML = " +---+<br> |   |<br> O   |<br>/|\\  |<br>/ \\  |<br>     |<br>=======";
        messageBox.innerHTML = "você perdeu! a palavra era " + word;
        document.getElementById("inputLetter").disabled = true;
    }

    if (hiddenWord.join("") == word) {
        messageBox.innerHTML = "você venceu!";
        document.getElementById("inputLetter").disabled = true;
    }
}