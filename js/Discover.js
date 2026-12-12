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

// load more / show less
document.addEventListener("DOMContentLoaded", function ()
{
    const STEP = 6;
    const loadMoreBtn = document.querySelector("#load-more");
    const loadLessBtn = document.querySelector("#load-less");
    const cards = document.querySelectorAll(".discover_card");
    let visible = STEP;

    function render()
    {
        cards.forEach((card, i) => card.classList.toggle("is-hidden", i >= visible));
        loadMoreBtn.hidden = visible >= cards.length;
        loadLessBtn.hidden = visible <= STEP;
    }

    loadMoreBtn.addEventListener("click", function ()
    {
        visible = Math.min(visible + STEP, cards.length);
        render();
    });

    loadLessBtn.addEventListener("click", function ()
    {
        visible = STEP;
        render();
        document.querySelector("#discover").scrollIntoView();
    });

    render();
});
