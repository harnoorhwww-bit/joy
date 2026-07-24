// Welcome Message
window.addEventListener("load", () => {
    setTimeout(() => {
        alert("🎮 Welcome to JOY FF ID DELAR\n\nPremium Free Fire ID Demo Website");
    }, 500);
});

// Buy Button Demo
const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("🛒 Demo Website\n\nThis is only a sample.\nNo purchase is available.");
    });
});

// Card Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-12px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px) scale(1)";
    });

});

// Scroll Animation
window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

// Initial Style
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";
});
