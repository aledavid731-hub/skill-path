
const careers = {
    frontend: {
        name: "Frontend Developer",
        skills: ["HTML", "CSS", "JavaScript", "Responsive Design", "React"]
    },

    backend: {
        name: "Backend Developer",
        skills: ["Python", "Java", "Database", "APIs", "Node.js"]
    },

    uiux: {
        name: "UI/UX Designer",
        skills: ["Design Principles", "Figma", "Wireframing", "Prototyping", "User Research"]
    },

    data: {
        name: "Data Analyst",
        skills: ["Excel", "SQL", "Python", "Statistics", "Data Visualization"]
    }
};

let currentCareer = "";

function selectCareer(career) {
    currentCareer = career;

    document.getElementById("career-title").innerText =
        careers[career].name;

    let savedSkills = JSON.parse(
        localStorage.getItem(career)
    ) || [];

    let skillHTML = "";

    for (let i = 0; i < careers[career].skills.length; i++) {
        let checked = savedSkills.includes(i) ? "checked" : "";

        skillHTML += `
            <div class="skill-item">
                <input type="checkbox" id="skill${i}"
                    ${checked} onchange="updateProgress()">

                <label for="skill${i}">
                    ${careers[career].skills[i]}
                </label>
            </div>
        `;
    }

    document.getElementById("roadmap-list").innerHTML =
        skillHTML;

    updateProgress();
}

function updateProgress() {
    if (currentCareer === "") return;

    let checkboxes = document.querySelectorAll(
        "#roadmap-list input"
    );

    let completed = [];

    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            completed.push(i);
        }
    }

    localStorage.setItem(
        currentCareer,
        JSON.stringify(completed)
    );

    let total = checkboxes.length;

    let percentage = Math.round(
        (completed.length / total) * 100
    );

    document.getElementById("progress-text").innerText =
        percentage + "% Completed";

    document.getElementById("progress-fill").style.width =
        percentage + "%";

    document.getElementById("completed-text").innerText =
        completed.length + " of " + total + " skills completed";
}
