const scrollRevealOption =
{
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

// Gallery
ScrollReveal().reveal(".gallery_photos .photos",
{
    ...scrollRevealOption,
    interval: 100,
});
