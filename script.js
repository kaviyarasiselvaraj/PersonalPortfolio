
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


// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

        const mailLink = `mailto:kaviyarasiselvaraj07@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

        window.location.href = mailLink;

    });

}


// Fetch Projects from Flask Backend
const container = document.getElementById("projects-container");

if (container) {

    fetch("https://personalportfolio-2zfh.onrender.com/projects")

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to fetch projects");
            }

            return response.json();

        })

        .then(projects => {

            container.innerHTML = "";

            projects.forEach(project => {

                const card = document.createElement("div");
                card.classList.add("project-card");

                const title = document.createElement("h3");
                title.textContent = project.title;

                const description = document.createElement("p");
                description.textContent = project.description;

                const technologies = document.createElement("p");

                const strong = document.createElement("strong");
                strong.textContent = "Technologies: ";

                technologies.appendChild(strong);
                technologies.appendChild(
                    document.createTextNode(project.technologies || "")
                );

                card.appendChild(title);
                card.appendChild(description);
                card.appendChild(technologies);

                container.appendChild(card);

            });

        })

        .catch(error => {

            console.error("Error fetching projects:", error);

            container.innerHTML = "<p>Unable to load projects. Please try again later.</p>";

        });

}
