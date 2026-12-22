
function getTooltipElements() {
    return {
        tooltip: document.getElementById("tooltip"),
        image: document.getElementById("tooltip-image"),
        description: document.getElementById("tooltip-description")
    };
}

function getTooltipDescription(datadesc) {
    const descriptions = {
        video: "Animation",
        noaudio: "No Audio",
        sjm: "Supreno Jami Martar",
        demo: "Demo/Practice Animation",
        series: "Part of a Series",
        tiny: "Teeny Tiny",
        bumper: "Bumper/Transitional",
        meta: "Meta (Ad/Tv Program)",
        archive: "Internet Archive Link",
        copy: "Click to copy this as an HTML element!",
        copyImg: "This 88x31 isn't a button. Just copy the image!"
    };

    return descriptions[datadesc] || datadesc;
}

// Show tooltip when hovering over an icon
document.addEventListener("mouseover", event => {
    const link = event.target.closest(".tooltip-link");
    if (!link) return;

    const { tooltip, image, description } = getTooltipElements();
    if (!tooltip || !image || !description) return;

    description.textContent = getTooltipDescription(link.dataset.description);

    if (link.dataset.image) {
        image.src = link.dataset.image;
        image.style.display = "flex";
    } else {
        image.style.display = "none";
    }

    tooltip.style.display = "flex";
});

// Move tooltip with cursor
document.addEventListener("mousemove", event => {
    if (!event.target.closest(".tooltip-link")) return;

    const { tooltip } = getTooltipElements();
    if (!tooltip) return;

    tooltip.style.left = (event.clientX + 15) + "px";
    tooltip.style.top = (event.clientY + 15) + "px";
});

// Hide tooltip when leaving an icon
document.addEventListener("mouseout", event => {
    const link = event.target.closest(".tooltip-link");
    if (!link) return;

    // Don't hide when moving between elements inside the same icon
    if (link.contains(event.relatedTarget)) return;

    const { tooltip } = getTooltipElements();
    if (tooltip) tooltip.style.display = "none";
});
