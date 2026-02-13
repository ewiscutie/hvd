const result = document.getElementById("result");

function showMessage() {
    showResult(
        "Happy Valentine’s Day, baby💜.Thank you for being so patient with me, especially on the days when I overthink, make mistakes, or struggle to express myself🥺. Thank you for coming into my life and bringing light, comfort, and happiness I didn’t even realize I was missing😳. Thank you for always trying to understand me my moods, my fears, my dreams, and even the parts of me that are hard to explain😶. I love you for everything you are, for your kindness, your strength, your heart, and for the way you care so deeply. No matter what life brings us, through the good days and the difficult ones, I will always be here for you, standing beside you, loving you, and choosing you every single day.🤍💜"
    );
}

function showDate() {
    showResult(
        "Since we’re long-distance and can’t go on a physical date, Roblox date? Or do you have something better in mind? ikaw bahala, indecisive ako baby.🥺"
    );
}

function showSurprise() {
    showResult(
        "Surprise unlocked: A heart that belongs to you, arms that will always hold you, kisses meant only for you, and a cuddle buddy for life.🙊😘"
    );
}

function showResult(text) {
    result.textContent = text;
    result.style.opacity = "1";
    result.style.transform = "translateY(0)";
}

