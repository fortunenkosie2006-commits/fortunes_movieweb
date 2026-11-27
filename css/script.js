function playTrailer(video) {
    const tryPlay = () => video.play().catch(() => {
        video.muted = true;
        return video.play().catch((error) => {
            console.error('Unable to play the trailer:', error);
        });
    });

    if (video.readyState >= 2) {
        return tryPlay();
    }

    video.addEventListener('loadeddata', tryPlay, { once: true });
    return null;
}

function toggleVideo(source) {
    const trailer = document.querySelector('.trailer');
    const video = trailer.querySelector('video');
    const isOpening = !trailer.classList.contains('active');

    trailer.classList.toggle('active', isOpening);

    if (isOpening) {
        const nextSource = source || video.dataset.defaultSrc || video.src;
        if (video.src !== nextSource) {
            video.src = nextSource;
        }
        video.muted = !source;
        video.load();
        requestAnimationFrame(() => playTrailer(video));
    } else {
        video.pause();
        video.currentTime = 0;
    }
}

function  changeBg(bg, title){
    const banner = document.querySelector('.banner');
    banner.style.backgroundImage = `url("./images/movies/${bg}")`;
    banner.style.backgroundSize = 'cover';
    banner.style.backgroundPosition = 'center';

    if (title) {
        document.querySelectorAll('.content').forEach(content => {
            content.classList.toggle('active', content.classList.contains(title));
        });
    }
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', event => {
        const banner = document.querySelector('.banner');
        const showNkosie = link.dataset.filter === 'Nkosie';

        if (showNkosie) {
            event.preventDefault();
        }

        banner.classList.toggle('Nkosie-active', showNkosie);
    });
});

const banner = document.querySelector('.banner');
const nkosieSection = document.querySelector('.Nkosie-cypr3x');

nkosieSection.addEventListener('mouseenter', () => {
    nkosieSection.dataset.previousBackground = banner.style.backgroundImage;
});

nkosieSection.addEventListener('mouseover', event => {
    const image = event.target.closest('img[data-background]');

    if (image) {
        banner.style.backgroundImage = `url("${image.dataset.background}")`;
        banner.style.backgroundSize = 'cover';
        banner.style.backgroundPosition = 'center';
    }
});

nkosieSection.addEventListener('mouseleave', () => {
    banner.style.backgroundImage = nkosieSection.dataset.previousBackground;
});