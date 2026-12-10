/* 프로젝트 버튼의 임시 주소에서만 기본 이동을 막습니다. */
document.querySelectorAll(".projects a.project-button").forEach((link) => {
    link.addEventListener("click", (event) => {
        if (link.getAttribute("href") === "#") {
            event.preventDefault();
        }
    });
});

/* 스크롤 등장과 스킬 바를 처음 보이는 시점에 한 번 재생합니다. */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                target.classList.remove("is-pending");
                observer.unobserve(target);
            }
        });
    }, { rootMargin: "0px 0px -36px 0px" });

    document.querySelectorAll("[data-reveal]").forEach((element) => {
        element.classList.add("is-pending");
        revealObserver.observe(element);
    });

    document.addEventListener("focusin", ({ target }) => {
        const section = target.closest(".is-pending");
        if (section) {
            section.classList.remove("is-pending");
            revealObserver.unobserve(section);
        }
    });
}
