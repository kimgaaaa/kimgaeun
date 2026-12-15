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

/* 실무 디자인 갤러리: 표시 순서대로 파일명을 추가하거나 삭제합니다. */
const selectedWorks = [
    "work-01.jpeg", "work-02.jpeg", "work-03.jpeg", "work-04.jpeg", "work-05.jpeg",
    "work-11.jpeg", "work-12.jpeg", "work-13.jpeg",
    "work-06.jpeg", "work-07.jpeg", "work-08.jpeg", "work-09.jpeg", "work-10.jpeg",
    "work-14.jpeg", "work-15.jpeg",
    "work-16.jpeg", "work-17.jpeg", "work-18.jpeg", "work-19.jpeg", "work-20.jpeg",
    "work-21.jpeg", "work-22.jpeg", "work-23.jpeg", "work-24.png", "work-25.jpeg"
];

const gallery = document.querySelector("#works-gallery");
const galleryTrigger = document.querySelector(".project-selected-works .btn-detail");

if (gallery && galleryTrigger && selectedWorks.length) {
    const stage = gallery.querySelector(".gallery-stage");
    const count = gallery.querySelector(".gallery-count");
    const formatNumber = (number) => String(number).padStart(2, "0");
    let currentIndex = 0;
    let pendingImage;

    function showWork(index) {
        const total = selectedWorks.length;
        const direction = stage.firstElementChild ? Math.sign(index - currentIndex) : 0;
        currentIndex = (index + total) % total;
        const number = formatNumber(currentIndex + 1);
        count.textContent = `${number} / ${formatNumber(total)}`;

        // 빠르게 넘길 때 늦게 도착한 이전 이미지는 표시하지 않습니다.
        const image = new Image();
        pendingImage = image;
        image.alt = `실무 디자인 작업물 ${number}`;
        image.onload = () => {
            if (pendingImage !== image) return;
            image.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight);
            image.style.setProperty("--slide-offset", `${direction * 6}vw`);
            stage.replaceChildren(image);
        };
        image.onerror = () => {
            if (pendingImage === image) {
                stage.textContent = "작업물 이미지를 불러올 수 없습니다.";
            }
        };
        image.src = `./images/selected-works/${selectedWorks[currentIndex]}`;
    }

    galleryTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        gallery.showModal();
        showWork(0);
    });

    gallery.querySelector(".gallery-prev").addEventListener("click", () => showWork(currentIndex - 1));
    gallery.querySelector(".gallery-next").addEventListener("click", () => showWork(currentIndex + 1));
    gallery.querySelector(".gallery-close").addEventListener("click", () => gallery.close());

    gallery.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showWork(currentIndex + (event.key === "ArrowLeft" ? -1 : 1));
        }
    });

    gallery.addEventListener("click", (event) => {
        if (event.target === gallery) gallery.close();
    });

    // Escape 닫기는 기본 dialog 동작을 사용합니다.
    gallery.addEventListener("close", () => {
        pendingImage = null;
        stage.replaceChildren();
        galleryTrigger.focus({ preventScroll: true });
    });
}
