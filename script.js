
console.log("Welcome to Kaviyarasi's Portfolio!");

// Select all sections
const sections = document.querySelectorAll("section");

// Create observer
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

// Observe each section
sections.forEach((section) => {
    observer.observe(section);
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailLink = `mailto:kaviyarasiselvaraj07@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailLink;
});

// Fetch projects from Flask backend
fetch("http://127.0.0.1:5000/projects")
    .then(response => response.json())
    .then(projects => {

        const container = document.getElementById("projects-container");

        container.innerHTML = "";

        projects.forEach(project => {

            const card = document.createElement("div");
            card.classList.add("project-card");

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p><strong>Technologies:</strong> ${project.technologies}</p>
            `;

            container.appendChild(card);

        });

    })
    .catch(error => {
        console.error("Error fetching projects:", error);
    });
