const darkBtn = document.getElementById("darkToggle");

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "☀️ 淺色模式";
    } else {
        darkBtn.textContent = "🌙 深色模式";
    }
});

const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    const skillTags = card.querySelectorAll(".skill-tag");
    const skillMsg = card.querySelector(".skill-msg");

    skillTags.forEach(function(tag) {
        tag.addEventListener("click", function() {
            skillTags.forEach(function(t) {
                t.classList.remove("active");
            });

            tag.classList.add("active");
            skillMsg.textContent = "對「" + tag.textContent + "」有興趣！";
        });
    });
});
