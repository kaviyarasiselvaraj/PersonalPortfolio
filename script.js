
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
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        try {
            const response = await fetch(
                "https://personalportfolio-2zfh.onrender.com/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        message: message
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to send message");
            }

            alert("Message sent successfully!");
            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);
            alert("Unable to send message. Please try again later.");
        }
    });
}


// Fetch Projects from Render Flask Backend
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
