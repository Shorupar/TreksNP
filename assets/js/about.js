const scrollRevealOption =
{
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

// about
ScrollReveal().reveal(".about_content .section_header", scrollRevealOption);

ScrollReveal().reveal(".about_content .section_subheader",
{
    ...scrollRevealOption,
    delay: 500,
});
