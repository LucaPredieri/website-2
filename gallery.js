(function () {
    'use strict';

    const viewer = document.getElementById('lightbox');
    const image = document.getElementById('lightboxImg');
    const close = document.getElementById('lightboxClose');
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

    document.querySelectorAll('.gallery-card').forEach(card => {
        const reset = () => card.classList.remove('is-lit');

        // Measure the stationary button so the moving print never shifts its hit area.
        card.addEventListener('pointermove', event => {
            if (!motion.matches || event.pointerType === 'touch' || viewer.open) return;
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            card.style.setProperty('--pitch', `${(y - 0.5) * 7}deg`);
            card.style.setProperty('--yaw', `${(0.5 - x) * 9}deg`);
            card.style.setProperty('--dx', `${(0.5 - x) * 28}px`);
            card.style.setProperty('--dy', `${28 - y * 18}px`);
            card.style.setProperty('--light-x', `${x * 100}%`);
            card.style.setProperty('--light-y', `${y * 100}%`);
            card.classList.add('is-lit');
        });
        card.addEventListener('pointerleave', reset);
        card.addEventListener('pointercancel', reset);
        motion.addEventListener('change', reset);

        card.addEventListener('click', () => {
            reset();
            const italian = document.documentElement.lang === 'it';
            viewer.setAttribute('aria-label', italian ? 'Visualizzatore foto' : 'Photo viewer');
            close.setAttribute('aria-label', italian ? 'Chiudi' : 'Close');
            const photo = card.querySelector('img');
            image.alt = photo.alt;
            image.src = photo.src;
            viewer.showModal();
        });
    });

    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => image.removeAttribute('src'));
})();
