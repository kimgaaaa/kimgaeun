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
    const total = selectedWorks.length;
    const wrapIndex = (index) => (index + total) % total;
    const images = new Map();
    let currentIndex = 0;
    let requestId = 0;
    let transition = Promise.resolve();

    function loadWork(index) {
        if (!images.has(index)) {
            const image = new Image();
            image.alt = `실무 디자인 작업물 ${formatNumber(index + 1)}`;
            image.src = `./images/selected-works/${selectedWorks[index]}`;
            images.set(index, image);
        }
        return images.get(index);
    }

    function preloadNeighbors(index) {
        const nearby = [wrapIndex(index - 1), index, wrapIndex(index + 1)];
        for (const key of images.keys()) {
            if (!nearby.includes(key)) images.delete(key);
        }
        nearby.forEach(loadWork);
    }

    async function crossfade(previous, image, direction) {
        const offset = direction * 14;
        const options = { duration: 320, easing: "ease-in-out", fill: "both" };
        previous.setAttribute("aria-hidden", "true");
        stage.append(image);
        const outgoing = previous.animate([
            { opacity: 1, transform: "translateX(0)" },
            { opacity: 0, transform: `translateX(${-offset}px)` }
        ], options);
        const incoming = image.animate([
            { opacity: 0, transform: `translateX(${offset}px)` },
            { opacity: 1, transform: "translateX(0)" }
        ], options);
        await Promise.allSettled([outgoing.finished, incoming.finished]);
        previous.remove();
        previous.removeAttribute("aria-hidden");
        outgoing.cancel();
        incoming.cancel();
    }

    async function showWork(index) {
        const id = ++requestId;
        const direction = Math.sign(index - currentIndex);
        currentIndex = wrapIndex(index);

        // 진행 중인 전환이 끝나면 누적된 입력의 최종 이미지만 디코딩합니다.
        await transition;
        if (id !== requestId || !gallery.open) return;
        const image = loadWork(currentIndex);
        try {
            await image.decode();
        } catch {
            if (id !== requestId || !gallery.open) return;
            images.delete(currentIndex);
            if (!stage.firstElementChild) stage.textContent = "작업물 이미지를 불러올 수 없습니다.";
            return;
        }
        if (id !== requestId || !gallery.open) return;

        count.textContent = `${formatNumber(currentIndex + 1)} / ${formatNumber(total)}`;
        preloadNeighbors(currentIndex);
        const previous = stage.firstElementChild;
        if (previous === image) return;
        image.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight);
        if (!previous || reducedMotion.matches) {
            stage.replaceChildren(image);
        } else {
            transition = crossfade(previous, image, direction);
        }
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
        requestId++;
        stage.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
        images.clear();
        count.textContent = "";
        stage.replaceChildren();
        galleryTrigger.focus({ preventScroll: true });
    });
}

/* 오롯 X배너 상세보기 */
const orotViewer = document.querySelector("#orot-viewer");
const orotTrigger = document.querySelector('[aria-controls="orot-viewer"]');

if (orotViewer && orotTrigger) {
    let fade;
    let closing = false;

    function fadeViewer(from, opacity) {
        fade?.cancel();
        fade = orotViewer.animate([{ opacity: from }, { opacity }], {
            duration: reducedMotion.matches ? 0 : 240,
            easing: "ease-in-out"
        });
        return fade;
    }

    function closeViewer() {
        if (closing) return;
        closing = true;
        fadeViewer(getComputedStyle(orotViewer).opacity, 0).onfinish = () => {
            orotViewer.close();
            orotTrigger.focus({ preventScroll: true });
            closing = false;
        };
    }

    orotTrigger.addEventListener("click", () => {
        orotViewer.showModal();
        fadeViewer(0, 1);
    });

    orotViewer.querySelector(".gallery-close").addEventListener("click", closeViewer);
    orotViewer.addEventListener("click", (event) => {
        if (event.target === orotViewer) closeViewer();
    });
    orotViewer.addEventListener("cancel", (event) => {
        event.preventDefault();
        closeViewer();
    });
}
