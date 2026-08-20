// Explore More বাটনে ক্লিক করলে স্মুথ স্ক্রল
function scrollToSection() {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
        aboutSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// IntersectionObserver দিয়ে আল্ট্রা-স্মুথ স্ক্রল অ্যানিমেশন
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section");

    const observerOptions = {
        root: null,
        threshold: 0.15, // সেকশনের ১৫% স্ক্রিনে আসলেই অ্যানিমেশন শুরু হবে
        rootMargin: "0px 0px -40px 0px"
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                sectionObserver.unobserve(entry.target); // একবার অ্যানিমেট হলে ট্র্যাকিং বন্ধ করবে (Performance Boost)
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add("hidden");
        sectionObserver.observe(section);
    });
});