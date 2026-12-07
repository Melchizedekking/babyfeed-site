document.addEventListener("DOMContentLoaded", function() {
    const toggleBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    toggleBtn.addEventListener('click', () => {
        // Toggle the 'show' class on the options container
        contactOptions.classList.toggle('show');
        
        // Change the arrow direction
        if (contactOptions.classList.contains('show')) {
            toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        } else {
            toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        }
    });
});
