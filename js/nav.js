// Common JavaScript for all pages
document.addEventListener('DOMContentLoaded', function(){
  // Handle mobile menu toggle
  document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('nav-open');
    document.body.style.overflow = document.querySelector('.nav-links').classList.contains('nav-open') ? 'hidden' : '';
  });
  
  // Close menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(function(link){
    link.addEventListener('click', function(){
      document.querySelector('.nav-links').classList.remove('nav-open');
      document.body.style.overflow = '';
    });
  });
  
  // Set active state in bottom nav
  const currentPath = window.location.pathname;
  document.querySelectorAll('.mobile-nav-links a').forEach(function(link) {
    if (currentPath.endsWith(link.getAttribute('href'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});