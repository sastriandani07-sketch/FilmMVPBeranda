document.addEventListener('DOMContentLoaded', () => {
    // Get elements
    const heroVideo = document.querySelector('.hero-preview video');
    const volumeIcon = document.getElementById('volumeIcon');

    // Initial state: video is muted
    heroVideo.muted = true;
    volumeIcon.classList.remove('fa-volume-up');
    volumeIcon.classList.add('fa-volume-mute');

    // Toggle volume on icon click
    volumeIcon.addEventListener('click', () => {
        if (heroVideo.muted) {
            heroVideo.muted = false;
            volumeIcon.classList.remove('fa-volume-mute');
            volumeIcon.classList.add('fa-volume-up');
        } else {
            heroVideo.muted = true;
            volumeIcon.classList.remove('fa-volume-up');
            volumeIcon.classList.add('fa-volume-mute');
        }
    });

    // Optional: Add basic carousel functionality (manual scroll for now, CSS scroll-snap handles snapping)
    // You could add buttons for true carousel navigation with more advanced JS.
});