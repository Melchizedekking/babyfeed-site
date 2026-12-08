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
    const menuLinks = document.querySelectorAll('.side-menu-links a:not(.dropdown-toggle)'); 
    
    // Dropdown Elements
    const servicesToggle = document.getElementById('services-toggle');
    const servicesDropdown = servicesToggle.parentElement; // The <li> with class "dropdown"

    function openSideMenu() {
        sideMenu.classList.add('open');
        menuOverlay.classList.add('open');
    }

    function closeSideMenu() {
        sideMenu.classList.remove('open');
        menuOverlay.classList.remove('open');
        // Optional: Close the dropdown when the side menu is closed
        servicesDropdown.classList.remove('open'); 
    }

    hamburgerMenu.addEventListener('click', openSideMenu);
    closeMenu.addEventListener('click', closeSideMenu);
    menuOverlay.addEventListener('click', closeSideMenu);

    // Toggle the Services Dropdown
    servicesToggle.addEventListener('click', function(e) {
        e.preventDefault();
        servicesDropdown.classList.toggle('open');
    });

    // Close menu automatically when a link inside it is clicked (excluding the dropdown toggle)
    menuLinks.forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });

    /* --- 3. BOTTOM NAV ACTIVE STATE & SERVICES BUTTON LOGIC --- */
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const bottomServicesBtn = document.getElementById('bottom-services-btn');
    
    // Open side menu and Services dropdown when bottom "Services" is clicked
    bottomServicesBtn.addEventListener('click', function() {
        openSideMenu();
        // Open the dropdown automatically
        servicesDropdown.classList.add('open'); 
        
        // Handle active state visually
        bottomNavItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });

    // Handle standard bottom nav links (Home, Bookings, Find us, About)
    bottomNavItems.forEach(item => {
        if(item.id !== 'bottom-services-btn') {
            item.addEventListener('click', function() {
                bottomNavItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            });
        }
    });

});
