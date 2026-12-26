// REVIEWS: card
gsap.from("#review-card", {
    ...wave,
    scrollTrigger: {
        trigger: "#reviews",
        start: "top center",
    }
});

// FAQ: questions
gsap.from("#faq-list .faq-item", {
    ...wave,
    scrollTrigger: {
        trigger: "#faq-list",
        start: "top center",
    }
});
