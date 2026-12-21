// LONDON: info rows
gsap.from("#london .location-item", {
    ...wave,
    scrollTrigger: {
        trigger: "#london",
        start: "top center",
    }
});

// BERLIN: info rows
gsap.from("#berlin .location-item", {
    ...wave,
    scrollTrigger: {
        trigger: "#berlin",
        start: "top center",
    }
});

// ROMA: info rows
gsap.from("#roma .location-item", {
    ...wave,
    scrollTrigger: {
        trigger: "#roma",
        start: "top center",
    }
});

// CONTACT FORM: card
gsap.from("#contact-form-section .contact-form-card", {
    ...wave,
    scrollTrigger: {
        trigger: "#contact-form-section",
        start: "top center",
    }
});