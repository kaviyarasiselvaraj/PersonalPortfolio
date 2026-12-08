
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


// Projects Data
const projects = [

    {
        title: "Hospital Management System",
        description: "Developed a Hospital Management System using Python to manage hospital-related information and improve data management.",
        technologies: "Python"
    },

    {
        title: "AI-Based Fall Detection Wristband",
        description: "Developed a fall detection wristband concept to improve elderly safety through fall detection and emergency alerts.",
        technologies: "AI, IoT"
    },

    {
        title: "Digital Wallet with Transaction History",
        description: "Developed a digital wallet database system to manage user wallets, payment details and transaction history.",
        technologies: "Database, SQL"
    },

    {
        title: "IoT-Enabled Smart Health Monitoring and Emergency Alert System",
        description: "Developed an IoT-based smart health monitoring system with AI-based anomaly prediction to support health monitoring and emergency alerts.",
        technologies: "IoT, AI, Python"
    }

];


// Display Projects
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
