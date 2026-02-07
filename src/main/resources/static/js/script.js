/* =========================================
   1. Preloader Animation
   ========================================= */
window.addEventListener("load", () => {
    // Wait for the page to fully load
    const loader = document.querySelector(".loader-wrapper");

    // Optional: Add a small delay (e.g., 2000ms = 2 seconds) so users see the animation
    setTimeout(() => {
        // 1. Fade out visually
        loader.style.opacity = "0";

        // 2. Remove from layout after the fade transition (0.5s) is done
        setTimeout(() => {
            loader.style.display = "none";
        }, 500); 
    }, 2000);
});

/* =========================================
   2. Sticky Header Effect
   ========================================= */
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    
    // If user scrolls down more than 50 pixels, add the 'scrolled' class
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        // Remove the class if back at the top
        header.classList.remove("scrolled");
    }
});

/* =========================================
   3. Active Link Highlighting (Optional)
   ========================================= */
// This highlights the nav link (e.g., "About") when you scroll to that section
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if the current scroll position is inside this section
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});