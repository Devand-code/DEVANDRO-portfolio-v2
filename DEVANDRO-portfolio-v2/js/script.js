<<<<<<< HEAD
// Smooth scrolling for in-page navigation
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Video project modal
const projectModal = document.getElementById("projectModal");
const modalPanel = projectModal?.querySelector(".project-modal__panel");
const modalMedia = document.getElementById("modalMedia");
const modalVideo = document.getElementById("modalVideo");
const modalPlaceholder = document.getElementById("modalPlaceholder");

const modalFields = {
    title: document.getElementById("modalTitle"),
    category: document.getElementById("modalCategory"),
    description: document.getElementById("modalDescription"),
    role: document.getElementById("modalRole"),
    format: document.getElementById("modalFormat")
};

let previouslyFocusedElement = null;

function openProjectModal(projectButton) {
    if (!projectModal) return;

    previouslyFocusedElement = projectButton;

    modalFields.title.textContent = projectButton.dataset.title || "Untitled project";
    modalFields.category.textContent = projectButton.dataset.category || "SELECTED WORK";
    modalFields.description.textContent = projectButton.dataset.description || "";
    modalFields.role.textContent = projectButton.dataset.role || "Video Editor";
    modalFields.format.textContent = projectButton.dataset.format || "16:9";

    const videoPath = projectButton.dataset.video?.trim();

    // Stop and clear the previous project video.
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalVideo.hidden = true;
    modalPlaceholder.hidden = false;

    // Set the player shape based on the original video ratio.
    modalMedia.classList.toggle(
        "is-vertical",
        projectButton.dataset.format === "9:16"
    );

    if (videoPath) {
        modalVideo.src = videoPath;
        modalVideo.hidden = false;
        modalPlaceholder.hidden = true;
        modalVideo.load();
    }

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    projectModal.querySelector(".project-modal__close")?.focus();
}

function closeProjectModal() {
    if (!projectModal || !projectModal.classList.contains("is-open")) return;

    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    modalVideo.pause();

    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
    }
}

document.querySelectorAll(".project-trigger").forEach((button) => {
    button.addEventListener("click", () => openProjectModal(button));
});

projectModal?.querySelectorAll("[data-modal-close]").forEach((element) => {
    element.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProjectModal();
    }
});
=======
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'});}}));
>>>>>>> 490a1d7af48ceb9c8d10eb9404fc28dfc45a205d
