// Clubs array
const clubs = [
    {
        name: "Futsal Club",
        description: "Team spirit keeps the energy high and the competition friendly!",
        details: `<p><strong>Thursdays, 17:00</strong><br>Pavilhão 1 – Estádio Universitário de Lisboa<br>(Indoor or outdoor field)</p>`,
        image: "../assets/img/social_clubs/futsal.png"
    },
    {
        name: "Tabletop Club",
        description: "Weekly sessions of exciting board games and great company!",
        details: `<p><strong>Tuesdays, 18:00–21:00</strong><br>Room 6.3.27</p>`,
        image: "../assets/img/social_clubs/tabletop.png"
    },
    {
        name: "Arts & Crafts Club",
        description: "Take a creative break to craft, chat, and unwind together. Bring a project you are working on!",
        details: `<p><strong>Wednesdays, 18:00–20:00</strong><br>Room 6.3.27</p>`,
        image: "../assets/img/social_clubs/arts.png"
    },
    {
        name: "Movie Club",
        description: "Watch, discuss, and enjoy movies together!",
        image: "../assets/img/social_clubs/movie.png"
    },
    {
        name: "Running Club",
        description: "Share your running feats and hit the road together!",
        details: `<p><strong>Mondays at 18:00</strong></p>`,
        image: "../assets/img/social_clubs/running.png"
    },
    {
        name: "Volleyball Club",
        description: "Serve, spike, and have fun with fellow LASIGE members!",
        details: `<p><strong>Mondays, 16:30–17:30</strong><br>Estádio Universitário, Pavilhão nº 1</p>
            <p><strong>Meeting points:</strong><br>16:15 at Pavilhão nº 1<br>or 15:50 in room 6.3.29.</p>`,
        image: "../assets/img/social_clubs/volleyball.png"
    }
];

// Container reference
const container = document.getElementById("clubs-container");
const clubsScriptUrl = document.currentScript.src;

// Generate club cards.
clubs.forEach(club => {
    const row = document.createElement("article");
    row.className = "club-card";

    row.innerHTML = `
        <h3 class="visually-hidden">${club.name}</h3>
        <img src="${new URL(club.image, clubsScriptUrl).href}" alt="${club.name}" loading="lazy" width="360" height="100">
        <p class="text-muted">${club.description}</p>
        ${club.details ? `<div class="club-details">${club.details}</div>` : ""}
    `;

    container.appendChild(row);
});
