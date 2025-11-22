document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        navLinks.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', isMenuOpen.toString());
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    }

    // Close menu with animation
    function closeMenu() {
        if (isMenuOpen) {
            isMenuOpen = false;
            navLinks.classList.remove('nav-open');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    // Menu toggle with improved touch handling
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            closeMenu();
            // Navigate to the link's href
            window.location.href = link.getAttribute('href');
        });
    });

    // Improved scroll handling for bottom nav
    let lastScroll = window.pageYOffset;
    let scrollTimeout;

    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        
        const currentScroll = window.pageYOffset;
        const isScrollingDown = currentScroll > lastScroll;
        const scrollThreshold = 50;
        
        if (Math.abs(currentScroll - lastScroll) > scrollThreshold) {
            if (isScrollingDown && currentScroll > 100) {
                mobileNav.style.transform = 'translateY(100%)';
            } else {
                mobileNav.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        }

        // Reset scroll state after scroll stops
        scrollTimeout = setTimeout(() => {
            mobileNav.style.transform = 'translateY(0)';
        }, 150);
    }, { passive: true });

    // Set active state in bottom nav with transition
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    mobileNavLinks.forEach(function(link) {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            requestAnimationFrame(() => {
                link.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    link.style.transform = 'scale(1)';
                }, 200);
            });
        } else {
            link.classList.remove('active');
        }
    });

    // Enhanced touch handling for mobile
    let touchStartY = null;
    let touchStartX = null;
    let isSwiping = false;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        isSwiping = false;
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
        if (!touchStartY || !touchStartX) return;
        
        const touchY = e.touches[0].clientY;
        const touchX = e.touches[0].clientX;
        const diffY = touchStartY - touchY;
        const diffX = touchStartX - touchX;
        
        // Determine if it's a vertical swipe
        if (!isSwiping && Math.abs(diffY) > Math.abs(diffX)) {
            isSwiping = true;
            
            if (Math.abs(diffY) > 50) {
                if (diffY > 0) {
                    // Swipe up - show nav
                    mobileNav.style.transform = 'translateY(0)';
                } else {
                    // Swipe down - hide nav
                    mobileNav.style.transform = 'translateY(100%)';
                }
            }
        }
    }, { passive: true });

    document.addEventListener('touchend', function() {
        touchStartY = null;
        touchStartX = null;
        isSwiping = false;
    }, { passive: true });

    // Double tap prevention
    let lastTap = 0;
    menuToggle.addEventListener('touchend', function(e) {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 500 && tapLength > 0) {
            e.preventDefault();
        }
        lastTap = currentTime;
    });
});