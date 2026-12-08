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

    /* --- 2. SIDE MENU (HAMBURGER) & DROPDOWN LOGIC --- */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const menuLinks = document.querySelectorAll('.side-menu-links a:not(.dropdown-toggle)'); 
    
    // Dropdown Elements
    const servicesToggle = document.getElementById('services-toggle');
    const servicesDropdown = servicesToggle.parentElement; 

    function openSideMenu() {
        sideMenu.classList.add('open');
        menuOverlay.classList.add('open');
    }

    function closeSideMenu() {
        sideMenu.classList.remove('open');
        menuOverlay.classList.remove('open');
        // Close the dropdown when the side menu is closed
        servicesDropdown.classList.remove('open'); 
    }

    hamburgerMenu.addEventListener('click', openSideMenu);
    closeMenu.addEventListener('click', closeSideMenu);
    menuOverlay.addEventListener('click', closeSideMenu);

    // Toggle the Services Dropdown inside side menu
    servicesToggle.addEventListener('click', function(e) {
        e.preventDefault();
        servicesDropdown.classList.toggle('open');
    });

    // Close menu automatically when a standard link or sub-link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });

    /* --- 3. BOTTOM NAV ACTIVE STATE & SERVICES LOGIC --- */
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const bottomServicesBtn = document.getElementById('bottom-services-btn');
    
    // When bottom "Services" is clicked, open side menu and expand the dropdown
    bottomServicesBtn.addEventListener('click', function() {
        openSideMenu();
        servicesDropdown.classList.add('open'); 
        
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

    /* --- 4. "EXPLORE OUR SERVICES" BUTTONS LOGIC --- */
    // Since both buttons have the same ID, we use querySelectorAll
    const exploreServiceBtns = document.querySelectorAll('#explore-services-btn');
    
    exploreServiceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 1. Open the side menu
            openSideMenu();
            // 2. Expand the services dropdown
            servicesDropdown.classList.add('open');
            // 3. Update the bottom nav highlight to show "Services" is active
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            bottomServicesBtn.classList.add('active');
        });
    });

});
