document.addEventListener("DOMContentLoaded", function() {
    const toggleBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    toggleBtn.addEventListener('click', () => {
        // Toggle the 'hidden' class
        contactOptions.classList.toggle('hidden');
        
        // Change the arrow direction based on whether it's hidden or not
        if (contactOptions.classList.contains('hidden')) {
            // Buttons are now hidden, so arrow should point UP (to open)
            toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        } else {
            // Buttons are now visible, so arrow should point DOWN (to close)
            toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        }
    });
});
