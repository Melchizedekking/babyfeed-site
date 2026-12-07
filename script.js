document.addEventListener("DOMContentLoaded", function() {
    
    /* --- 1. FLOATING WHATSAPP/PHONE BUTTON LOGIC --- */
    const toggleContactBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    if (toggleContactBtn) {
        toggleContactBtn.addEventListener('click', () => {
            contactOptions.classList.toggle('hidden');
            
            if (contactOptions.classList.contains('hidden')) {
                toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        });
    }

    /* --- 2. SIDE MENU (HAMBURGER) LOGIC --- */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    hamburgerMenu.addEventListener('click', () => {
        sideMenu.classList.add('open');
        menuOverlay.classList.add('open');
    });

    function closeSideMenu() {
        sideMenu.classList.remove('open');
        menuOverlay.classList.remove('open');
    }

    closeMenu.addEventListener('click', closeSideMenu);
    menuOverlay.addEventListener('click', closeSideMenu);

});
