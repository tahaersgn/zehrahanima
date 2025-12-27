document.addEventListener('DOMContentLoaded', () => {
    const flowers = document.querySelectorAll('.flower');
    const popup = document.getElementById('note-popup');
    const noteText = document.getElementById('note-text');
    const closeButton = document.getElementById('close-popup');

    flowers.forEach(flower => {
        flower.addEventListener('click', () => {
            const note = flower.getAttribute('data-note');
            
            noteText.textContent = note;
            popup.classList.remove('hidden');
            
            const handleClose = () => {
                popup.classList.add('hidden');
                closeButton.removeEventListener('click', handleClose);
                document.removeEventListener('keydown', handleEscape);
            };

            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    handleClose();
                }
            };
            
            closeButton.addEventListener('click', handleClose);
            document.addEventListener('keydown', handleEscape);
        });
    });
});