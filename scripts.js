document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.project-gallery-buttons');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const emptyMessage = document.getElementById('galleryEmpty');

    if (!filterButtons.length || !galleryItems.length) return;

    function filterGallery(filter) {
        let visibleCount = 0;

        galleryItems.forEach(item => {
            const categories = item.dataset.category.split(/\s+/).filter(Boolean);
            const show = filter === 'all' || categories.includes(filter);

            item.classList.toggle('d-none', !show);
            if (show) visibleCount++;
        });

        if (emptyMessage) {
            emptyMessage.classList.toggle('d-none', visibleCount > 0);
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            filterGallery(button.dataset.filter);
        });
    });

    filterGallery('all');
});