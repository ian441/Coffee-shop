document.addEventListener('DOMContentLoaded', function() {
    const menuOpenButton = document.getElementById('menu-open-button');
    const menuCloseButton = document.getElementById('menu-close-button');
    const navMenu = document.querySelector('.nav-menu');
    
    // Function to open menu
    function openMenu() {
        navMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        
        // Update button visibility
        menuOpenButton.style.display = 'none';
        menuCloseButton.style.display = 'block';
    }
    
    // Function to close menu
    function closeMenu() {
        navMenu.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Update button visibility
        menuOpenButton.style.display = 'block';
        menuCloseButton.style.display = 'none';
    }
    
    // Initialize button states
    function initializeMenu() {
        if (window.innerWidth <= 900) {
            menuCloseButton.style.display = 'none';
            menuOpenButton.style.display = 'block';
        } else {
            menuCloseButton.style.display = 'none';
            menuOpenButton.style.display = 'none';
        }
    }
    
    // Event listeners for menu buttons
    menuOpenButton.addEventListener('click', openMenu);
    menuCloseButton.addEventListener('click', closeMenu);
    
    // Close menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                closeMenu();
                // Optional: Add smooth scroll to section here
            }
        });
    });
    
    // Close menu when clicking outside (on overlay)
    navMenu.addEventListener('click', function(e) {
        if (e.target === navMenu) {
            closeMenu();
        }
    });
    
    // Close menu on escape key press
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 900) {
            // Reset menu and buttons on desktop
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            menuCloseButton.style.display = 'none';
            menuOpenButton.style.display = 'none';
        } else {
            // On mobile, ensure proper button states
            initializeMenu();
        }
    });
    
    // Initialize menu on page load
    initializeMenu();
});

/* Swiper JS Initialization */ 

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 20,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
breakpoints: {
    0: {
      slidesPerView: 1,     
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
  
});