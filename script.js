document.addEventListener("DOMContentLoaded", () => {
    
    // --- Typewriter Dynamic Sequence ---
    const textTarget = document.getElementById("typing-text");
    const professions = ["Front-End Developer ", "Python Developer ", "UI Designer ", "Data analyst  "];
    let profIdx = 0, charIdx = 0, isDeleting = false;

    function typeEffect() {
        const current = professions[profIdx];
        textTarget.textContent = isDeleting ? current.substring(0, charIdx--) : current.substring(0, charIdx++);
        
        let speed = isDeleting ? 70 : 130;
        if (!isDeleting && charIdx === current.length) { speed = 2000; isDeleting = true; }
        else if (isDeleting && charIdx === 0) { isDeleting = false; profIdx = (profIdx + 1) % professions.length; }
        
        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // --- Core Viewport Slider Machine (Click + Mousewheel Detection) ---
    const wrapper = document.getElementById("wrapper");
    const navItems = document.querySelectorAll(".nav-item");
    const totalSections = navItems.length;
    
    let currentIdx = 0;
    let isScrollingAllowed = true;

    function moveToSection(index) {
        if (index < 0 || index >= totalSections) return;
        
        currentIdx = index;
        wrapper.style.transform = `translateY(-${currentIdx * 100}%)`;
        
        navItems.forEach(nav => nav.classList.remove("active"));
        const activeNav = document.querySelector(`.nav-item[data-index="${currentIdx}"]`);
        if (activeNav) activeNav.classList.add("active");
    }

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetIndex = parseInt(item.getAttribute("data-index"));
            moveToSection(targetIndex);
        });
    });

    window.addEventListener("wheel", (e) => {
        if (!isScrollingAllowed) return;

        if (e.deltaY > 30) {
            if (currentIdx < totalSections - 1) {
                lockScrollingTimeout();
                moveToSection(currentIdx + 1);
            }
        } else if (e.deltaY < -30) {
            if (currentIdx > 0) {
                lockScrollingTimeout();
                moveToSection(currentIdx - 1);
            }
        }
    }, { passive: true });

    function lockScrollingTimeout() {
        isScrollingAllowed = false;
        setTimeout(() => {
            isScrollingAllowed = true;
        }, 900); // Perfectly calibrated to transition sequence
    }
});