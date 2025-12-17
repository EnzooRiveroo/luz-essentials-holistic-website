const PRIMARY_COLOR = '#385E47';
const ACCENT_COLOR = '#A3B18A';
const SECONDARY_COLOR = '#F7EFE8';

/* Función para ocultar el splash screen y habilitar el scroll */
function hideSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        splashScreen.classList.add('hidden');
        document.body.classList.remove("no-scroll");
    }
}

/* Congiruación logica de carrusel*/
function setupProductCarousel() {
    const carousel = document.getElementById('product-carousel');
    const prevButton = document.getElementById('carousel-prev');
    const nextButton = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!carousel || !dotsContainer) return;

    const items = carousel.querySelectorAll('.carousel-item');
    let currentIndex = 0;
    let autoSlideInterval;
    const slideDuration = 5000;

    if (items.length <= 1) {
        dotsContainer.style.display = 'none';
        return;
    }

    const updateDots = () => {
        dotsContainer.innerHTML = '';
        items.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('carousel-dot');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => {
                scrollToItem(index);
            });
            dotsContainer.appendChild(dot);
        });
    };

    const scrollToItem = (index) => {
        if (items.length === 0 || index === currentIndex) return;

        const scrollPosition = items[index].offsetLeft;
        carousel.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
        currentIndex = index;
        updateDots();
        resetAutoSlide();
    };

    const startAutoSlide = () => {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
            let newIndex = (currentIndex + 1) % items.length;
            scrollToItem(newIndex);
        }, slideDuration);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    updateDots();

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            let newIndex = (currentIndex - 1 + items.length) % items.length;
            scrollToItem(newIndex);
        });
    }

    if (nextButton) {
        nextButton.addEventListener('click', () => {
            let newIndex = (currentIndex + 1) % items.length;
            scrollToItem(newIndex);
        });
    }

    carousel.addEventListener('scroll', () => {
        const scrollLeft = carousel.scrollLeft;

        let closestIndex = 0;
        let minDiff = Infinity;

        items.forEach((item, index) => {
            const diff = Math.abs(item.offsetLeft - scrollLeft);
            if (diff < minDiff) {
                minDiff = diff;
                closestIndex = index;
            }
        });

        clearTimeout(carousel.scrollTimeout);
        carousel.scrollTimeout = setTimeout(() => {
            if (currentIndex !== closestIndex) {
                currentIndex = closestIndex;
                updateDots();
                resetAutoSlide();
            }
        }, 150);
    });

    startAutoSlide();
}

/* Config. Modal */
function setupImageModal() {
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModalButton = document.getElementById('close-modal');
    const zoomButtons = document.querySelectorAll('.zoom-button');

    if (!modal) return;

    const openModal = (imageSrc) => {
        modalImage.src = imageSrc;
        modal.classList.remove('hidden');
        document.body.classList.add("no-scroll");
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.classList.remove("no-scroll");
        modalImage.src = "";
    };

    zoomButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const imageSrc = button.getAttribute('data-image-src');
            openModal(imageSrc);
            event.stopPropagation();
        });
    });

    closeModalButton.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}
/* Config. nav celular */
function setupMobileMenuToggle() {
    const button = document.getElementById('mobile-menu-button');
    const menu = document.getElementById('mobile-menu');

    if (!button || !menu) return;

    button.addEventListener('click', () => {
        menu.classList.toggle('hidden');

        const isExpanded = button.getAttribute('aria-expanded') === 'true' || false;
        button.setAttribute('aria-expanded', !isExpanded);
    });
}

/*  Func principal DOM loade */
document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        document.body.classList.add("no-scroll");
        splashScreen.addEventListener('click', hideSplashScreen);
        setTimeout(hideSplashScreen, 6000);
    } else {
        document.body.classList.remove("no-scroll");
    }
    setupMobileMenuToggle();
    if (document.getElementById('product-carousel')) {
        setupProductCarousel();
    }
    setupImageModal();
});

// Config. carrusel
const track = document.querySelector(".carousel-track");
const items = document.querySelectorAll(".carousel-item");

const prevBtn = document.getElementById("carousel-prev");
const nextBtn = document.getElementById("carousel-next");
const indicatorsContainer = document.getElementById("carousel-indicators");

let currentIndex = 0;
let autoPlayInterval = null;

items.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className =
        "w-3 h-3 rounded-full bg-gray-300 cursor-pointer transition-all";
    dot.dataset.index = i;
    indicatorsContainer.appendChild(dot);
});

const indicators = indicatorsContainer.querySelectorAll("div");

function updateCarousel() {
    const width = track.clientWidth;
    track.scrollTo({
        left: width * currentIndex,
        behavior: "smooth"
    });

    indicators.forEach((dot, i) => {
        dot.className =
            "w-3 h-3 rounded-full cursor-pointer transition-all " +
            (i === currentIndex ? "bg-primary scale-125" : "bg-gray-300");
    });
}

function goNext() {
    currentIndex = (currentIndex + 1) % items.length;
    updateCarousel();
}

function goPrev() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateCarousel();
}

function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(goNext, 4000);
}

function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
}
if (prevBtn) prevBtn.addEventListener("click", () => {
    goPrev();
    startAutoPlay();
});

if (nextBtn) nextBtn.addEventListener("click", () => {
    goNext();
    startAutoPlay();
});

indicators.forEach(dot => {
    dot.addEventListener("click", () => {
        currentIndex = parseInt(dot.dataset.index);
        updateCarousel();
        startAutoPlay();
    });
});

window.addEventListener("resize", updateCarousel);

updateCarousel();
startAutoPlay();
