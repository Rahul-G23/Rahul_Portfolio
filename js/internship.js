/**
 * ==========================================
 * Internship Section
 * ==========================================
 */

function initializeInternship() {

    console.log("Internship Initialized");

    const container =
    document.getElementById("internship-grid");

    if (!container) {

        console.error(
            "Internship container not found."
        );

        return;

    }

    renderInternship(container);

}


/**
 * ==========================================
 * Render Internship
 * ==========================================
 */

function renderInternship(container) {

    container.innerHTML = "";

    INTERNSHIP.items.forEach(item => {

        container.appendChild(
            createInternshipCard(item)
        );

    });

}


/**
 * ==========================================
 * Create Internship Card
 * ==========================================
 */

function createInternshipCard(item) {

    const card =
        document.createElement("div");

    card.className = "internship-card";

    card.innerHTML = `

        <!-- Internship Header -->

        <div class="internship-header">

            <div class="internship-icon">

                <i class="fa-solid fa-briefcase"></i>

            </div>

            <div class="internship-heading">

                <span class="internship-tag">
                    ${INTERNSHIP.tag}
                </span>

                <h3 class="internship-role">
                    ${item.role}
                </h3>

                <p class="internship-organization">
                    ${item.organization}
                </p>

            </div>

            <span class="internship-status">
                ${item.status}
            </span>

        </div>


        <!-- Internship Description -->

        <div class="internship-description">

            <p>
                ${item.description}
            </p>

        </div>


        <!-- Projects -->

        <div class="internship-projects">

            <h4>
                <i class="fa-solid fa-code"></i>
                Projects Developed
            </h4>

            <div class="internship-project-grid">

                ${item.projects.map(project =>
                    createInternshipProject(project)
                ).join("")}

            </div>

        </div>


        <!-- Documents -->

        <div class="internship-documents">

            <h4>
                <i class="fa-solid fa-folder-open"></i>
                Internship Documents
            </h4>

            <div class="internship-document-buttons">

                ${createInternshipDocument(
                    item.documents.certificate
                )}

                ${createInternshipDocument(
                    item.documents.lor
                )}

            </div>

        </div>

    `;

    return card;

}


/**
 * ==========================================
 * Create Internship Project
 * ==========================================
 */

function createInternshipProject(project) {

    return `

        <div class="internship-project-card">

            <h5>
                ${project.name}
            </h5>

            <p>
                ${project.description}
            </p>


            <!-- Technologies -->

            <div class="internship-technologies">

                ${project.technologies.map(technology => `

                    <span class="internship-tech-chip">
                        ${technology}
                    </span>

                `).join("")}

            </div>


            <!-- Project Links -->

            <div class="internship-project-links">

                ${
                    project.github
                    ? `
                        <a
                            href="${project.github}"
                            target="_blank"
                            rel="noopener noreferrer">

                            <i class="fa-brands fa-github"></i>
                            GitHub

                        </a>
                    `
                    : ""
                }

                ${
                    project.demo
                    ? `
                        <a
                            href="${project.demo}"
                            target="_blank"
                            rel="noopener noreferrer">

                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            Live Demo

                        </a>
                    `
                    : ""
                }

            </div>

        </div>

    `;

}


/**
 * ==========================================
 * Create Internship Document
 * ==========================================
 */

function createInternshipDocument(document) {

    if (!document || !document.file) {

        return "";

    }

    return `

        <a
            href="${document.file}"
            target="_blank"
            rel="noopener noreferrer"
            class="internship-document-btn">

            <i class="fa-solid fa-file-pdf"></i>

            ${document.title}

            <i class="fa-solid fa-arrow-up-right-from-square"></i>

        </a>

    `;

}