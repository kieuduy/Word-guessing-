let guessedWord = document.getElementById("guessedWord")
let hint = document.getElementById("hint")
let input = document.getElementById("input")
let button = document.getElementById("buttton")
let myForm = document.getElementById("myForm")
let words = ["duck", "car", "earth"]
let hints = ["an animal", "a vehicle", "a planet"]
let currentIndex = 0;

let chances = document.getElementById("chances")
let count = 0;

let word
let tempArr = []
let print

// for (let i = 0; i < word.length; i++) {
//     tempArr.push("_")
// }
function initNewWord() {
    if (currentIndex >= words.length) {
        guessedWord.textContent = "GAME OVER";
        hint.textContent = "Well done!";
        alert("🎉 Congratulations! You have finished the whole game!");
        // Dừng hàm tại đây để không bị lỗi 'length' của undefined
        return;
    }

    tempArr = []
    word = words[currentIndex]

    for (let i = 0; i < words[currentIndex].length; i++) {
        tempArr.push("_")
    }
    count = 0;
    let print = tempArr.join(" ")
    guessedWord.textContent = print
    hint.textContent = hints[currentIndex]
    chances.textContent = "You have " + (word.length * 2) + " chances left!"
}
initNewWord()

// initNewWord(currentIndex, words)
// chances.textContent = "You have " + (word.length * 2 - count) + " chances left!"

myForm.onsubmit = function (e) {
    e.preventDefault();

    if (count < word.length * 2 & currentIndex < words.length) {
        let val = input.value
        input.value = ""
        for (let i = 0; i < word.length; i++) {

            if (word[i] === val) {
                tempArr[i] = val
            }
        }

        count++
        chances.textContent = "You have " + (word.length * 2 - count) + " chances left!"
        console.log(count)
        print = tempArr.join(" ")
        guessedWord.textContent = print

        if (tempArr.join("") === word) {
            alert("Congratulations!")

            currentIndex++
            initNewWord()

            console.log(word)
        }
    }
    else {
        alert("You have lost!")
    }
}




