
// ========================================
// 01. Academic Milestone Data
// ========================================

const milestones = [

    {
        year: "2015",
        month: "",
        date: "2015",
        title: "Lanzhou University",
        description: "Enrolled at Lanzhou University.",
        image: "",
        link: ""
    },

    {
        year: "2019",
        month: "",
        date: "2019",
        title: "Fudan University",
        description: "Enrolled at Fudan University.",
        image: "",
        link: ""
    },

    {
        year: "2022",
        month: "FEB",
        date: "February 2022",
        title: "The Journal of Neuroscience",
        description: "Publication in The Journal of Neuroscience.",
        image: "",
        link: ""
    },

    {
        year: "2022",
        month: "OCT",
        date: "October 2022",
        title: "Neuroscience Bulletin",
        description: "Joined Neuroscience Bulletin.",
        image: "",
        link: ""
    },

    {
        year: "2023",
        month: "MAR",
        date: "March 2023",
        title: "Chengyu Li's Lab",
        description: "Joined Chengyu Li's Lab as a research assistant.",
        image: "",
        link: ""
    },

    {
        year: "2023",
        month: "NOV",
        date: "November 2023",
        title: "University of Lausanne",
        description: "Began PhD studies at the University of Lausanne, Switzerland.",
        image: "",
        link: ""
    },

    {
        year: "2024",
        month: "AUG",
        date: "August 2024",
        title: "Advanced Science",
        description: "Publication in Advanced Science.",
        image: "",
        link: ""
    }

];


// ========================================
// 02. SVG Helper
// ========================================

const svgNS = "http://www.w3.org/2000/svg";

function createSVG(tag, attributes = {}) {

    const element = document.createElementNS(svgNS, tag);

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;
}


// ========================================
// 03. Generate Responsive Timeline
// ========================================

function renderTimeline() {

    const container = document.getElementById("timeline");

    container.replaceChildren();

    const mobile = window.innerWidth <= 600;

    const width = mobile ? 340 : 1000;
    const perRow = mobile ? 1 : 3;
    const rowHeight = mobile ? 105 : 150;

    const rows = Math.ceil(milestones.length / perRow);

    const left = mobile ? 45 : 45;
    const right = width - 45;
    const top = 30;

    const lastY = top + (rows - 1) * rowHeight;

    const height = mobile
        ? lastY + 100
        : lastY + 90;

    const svg = createSVG("svg", {
        viewBox: `0 0 ${width} ${height}`,
        role: "group",
        "aria-label": "Academic journey milestones"
    });

    let pathData;

    if (mobile) {

        pathData = `M ${left} 10
                    V ${lastY + 60}`;

    } else {

        pathData = `M ${left} ${top}`;

        for (let row = 0; row < rows; row++) {

            const y = top + row * rowHeight;

            const endX = row % 2 === 0
                ? right
                : left;

            pathData += ` H ${endX}`;

            if (row < rows - 1) {

                const direction = row % 2 === 0
                    ? 1
                    : -1;

                const bendX = endX + direction * 35;

                pathData += `
                    C ${bendX} ${y},
                      ${bendX} ${y + 45},
                      ${bendX} ${y + rowHeight / 2}

                    S ${bendX} ${y + rowHeight},
                      ${endX} ${y + rowHeight}
                `;
            }
        }
    }

    svg.appendChild(createSVG("path", {
        d: pathData,
        class: "timeline-path"
    }));


    // Generate milestone nodes

    milestones.forEach((event, index) => {

        const row = Math.floor(index / perRow);
        const column = index % perRow;

        let x;
        const y = top + row * rowHeight;

        if (mobile) {

            x = left;

        } else {

            const spacing = (right - left) / perRow;

            const position =
                left + spacing * (column + 0.5);

            x = row % 2 === 0
                ? position
                : width - position;
        }

        const group = createSVG("g", {
            class: "timeline-node",
            transform: `translate(${x}, ${y})`,
            tabindex: "0",
            role: "button",
            "aria-label": `${event.date}: ${event.title}`,
            "aria-haspopup": "dialog"
        });

        const tooltip = createSVG("title");
        tooltip.textContent = event.title;
        group.appendChild(tooltip);

        group.appendChild(createSVG("circle", {
            r: 24,
            class: "node-halo"
        }));

        group.appendChild(createSVG("circle", {
            r: 6,
            class: "node-dot"
        }));

        const year = createSVG("text", {
            x: mobile ? 30 : 0,
            y: mobile ? 0 : 35,
            "text-anchor": mobile ? "start" : "middle",
            class: "year-label"
        });

        year.textContent = event.year;

        group.appendChild(year);

        if (event.month) {

            const month = createSVG("text", {
                x: mobile ? 30 : 0,
                y: mobile ? 23 : 56,
                "text-anchor": mobile ? "start" : "middle",
                class: "month-label"
            });

            month.textContent = event.month;

            group.appendChild(month);
        }

        group.addEventListener("click", () => {
            openMilestone(event);
        });

        group.addEventListener("keydown", (e) => {

            if (e.key === "Enter" || e.key === " ") {

                e.preventDefault();
                openMilestone(event);

            }
        });

        svg.appendChild(group);

    });


    // Future arrow and label

    const endX = mobile
        ? left
        : (rows - 1) % 2 === 0 ? right : left;

    const endY = mobile
        ? lastY + 60
        : lastY;

    const arrowPath = mobile
        ? `M ${endX - 6} ${endY - 10}
           L ${endX} ${endY}
           L ${endX + 6} ${endY - 10}`
        : (rows - 1) % 2 === 0
        ? `M ${endX - 10} ${endY - 6}
           L ${endX} ${endY}
           L ${endX - 10} ${endY + 6}`
        : `M ${endX + 10} ${endY - 6}
           L ${endX} ${endY}
           L ${endX + 10} ${endY + 6}`;

    svg.appendChild(createSVG("path", {
        d: arrowPath,
        class: "timeline-path"
    }));

    const future = createSVG("text", {
        x: mobile ? left + 25 : endX,
        y: mobile ? endY + 5 : endY + 35,
        "text-anchor": mobile
            ? "start"
            : (rows - 1) % 2 === 0 ? "end" : "start",
        class: "future-label"
    });

    future.textContent = "To be continued...";

    svg.appendChild(future);

    container.appendChild(svg);
}


// ========================================
// 04. Milestone Popup
// ========================================

const dialog = document.getElementById("event-dialog");

function openMilestone(event) {

    document.getElementById("event-date")
        .textContent = event.date;

    document.getElementById("event-title")
        .textContent = event.title;

    document.getElementById("event-description")
        .textContent = event.description;

    const image = document.getElementById("event-image");

    image.hidden = !event.image;

    if (event.image) {
        image.src = event.image;
        image.alt = event.title;
    } else {
        image.removeAttribute("src");
    }

    const link = document.getElementById("event-link");

    link.hidden = !event.link;

    if (event.link) {
        link.href = event.link;
    } else {
        link.removeAttribute("href");
    }

    dialog.showModal();
}

document.getElementById("close-dialog")
    .addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {

    if (event.target === dialog) {

        const rect = dialog.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            dialog.close();
        }
    }
});


// ========================================
// 05. Initialize Timeline
// ========================================

renderTimeline();

window.matchMedia("(max-width: 600px)")
    .addEventListener("change", renderTimeline);
