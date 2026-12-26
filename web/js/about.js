gsap.from("#our-story-image img", {
    ...wave,
    scrollTrigger: {
        trigger: "#our-story",
        start: "top center",
    }
});

// TRUSTED BY: logos
gsap.from("#trusted-by .trusted-logos img", {
    ...wave,
    scrollTrigger: {
        trigger: "#trusted-by",
        start: "top center",
    }
});

// OUR LEADERS: cards
gsap.from("#our-leaders .leader-card", {
    ...wave,
    scrollTrigger: {
        trigger: "#our-leaders",
        start: "top center",
    }
});

// RED BAND: moves left
gsap.fromTo("#banner-red .banner-track",
    { xPercent: 0 }, // FROM
    { xPercent: -50, duration: 20, ease: "none", repeat: -1 } // TO
);

// YELLOW BAND: moves right
gsap.fromTo("#banner-yellow .banner-track",
    { xPercent: -50 }, // FROM
    { xPercent: 0, duration: 20, ease: "none", repeat: -1 } // TO
);