const scrollRevealOption =
{
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

// header
ScrollReveal().reveal(".header_container .section_header", scrollRevealOption);
ScrollReveal().reveal(".header_container .section_subheader",
{
    ...scrollRevealOption,
    delay: 500,
});

// sections
ScrollReveal().reveal(".content, .content_intro, .content_destation h2, .Gallery h2", scrollRevealOption);
ScrollReveal().reveal(".content_details .details",
{
    ...scrollRevealOption,
    interval: 150,
});
ScrollReveal().reveal(".content_destation li",
{
    ...scrollRevealOption,
    interval: 150,
});
ScrollReveal().reveal(".content_img .image",
{
    ...scrollRevealOption,
    interval: 100,
});
