// GET IN TOUCH: contact info rows
gsap.from("#get-in-touch .contact-info-item", {
    ...wave,
    scrollTrigger: {
        trigger: "#get-in-touch",
        start: "top center",
    }
});

// GET IN TOUCH: form fields
gsap.from("#contact-form .form-field", {
    ...wave,
    scrollTrigger: {
        trigger: "#get-in-touch",
        start: "top center",
    }
});

// INSTAGRAM: photos
gsap.from("#instagram-gallery img", {
    ...wave,
    scrollTrigger: {
        trigger: "#instagram",
        start: "top center",
    }
});