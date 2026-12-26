// MAIN DISHES: photos
gsap.from("#main-dishes .main-dishes-images img", {
    ...wave,
    scrollTrigger: {
        trigger: "#main-dishes",
        start: "top center",
    }
});

// MAIN DISHES: list
gsap.from("#main-dishes .dish", {
    ...wave,
    scrollTrigger: {
        trigger: "#main-dishes",
        start: "top center",
    }
});

// TRUCK FAVORITES
gsap.from("#favorites-container .dish-icon", {
    ...wave,
    scrollTrigger: {
        trigger: "#truck-favorites",
        start: "top center",
    }
});

// WRAPS & TACOS
gsap.from("#wraps-tacos .dish", {
    ...wave,
    scrollTrigger: {
        trigger: "#wraps-tacos",
        start: "top center",
    }
});

// DRINKS
gsap.from("#drinks .drink-card", {
    ...wave,
    scrollTrigger: {
        trigger: "#drinks",
        start: "top center",
    }
});

// SNACKS & SIDES
gsap.from("#snacks-sides .dish", {
    ...wave,
    scrollTrigger: {
        trigger: "#snacks-sides",
        start: "top center",
    }
});