// Theme Toggle Functionality
(function() {
  'use strict';

  // Check for saved theme preference or use the system preference
  function getThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
      return savedTheme;
    } else {
      // Check if user has dark mode enabled at system level
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  }

  // Apply the theme with a visual transition effect
  function applyTheme(theme, animate = true) {
    // Add transition class if animation is requested
    if (animate) {
      document.body.classList.add('theme-transition');
      
      // Remove the transition class after the transition completes
      setTimeout(() => {
        document.body.classList.remove('theme-transition');
      }, 500);
    }
    
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      updateMetaThemeColor('#1a1a1a'); // Update theme-color meta tag for dark mode
    } else {
      document.body.classList.remove('dark-theme');
      updateMetaThemeColor('#ffffff'); // Update theme-color meta tag for light mode
    }
    
    // Update UI elements like images that might need to change with theme
    updateUIForTheme(theme);
    
    // Save the preference
    localStorage.setItem('theme', theme);
  }

  // Update meta theme-color for browser UI
  function updateMetaThemeColor(color) {
    // Find the theme-color meta tag if it exists, otherwise create it
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    
    metaThemeColor.content = color;
  }
  
  // Update UI elements based on theme (e.g., images that might need different versions)
  function updateUIForTheme(theme) {
    // You could switch image sources for elements that need different versions in dark/light modes
    // Example: document.getElementById('logo').src = theme === 'dark' ? 'dark-logo.png' : 'light-logo.png';
    
    // Add a data attribute to the html element for potential CSS targeting
    document.documentElement.setAttribute('data-theme', theme);
  }

  // Toggle the theme with a visual effect
  function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Add ripple effect to the toggle button
    addRippleEffect(this);
    
    applyTheme(newTheme, true);
  }
  
  // Add a ripple effect to the button when clicked
  function addRippleEffect(button) {
    // Create a ripple element
    const ripple = document.createElement('span');
    ripple.classList.add('theme-toggle-ripple');
    button.appendChild(ripple);
    
    // Remove it after animation completes
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Add CSS for the ripple effect
  function addRippleStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .theme-transition * {
        transition: background-color 0.5s ease, color 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease !important;
      }
      
      .theme-toggle-ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.7);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
      }
      
      @keyframes ripple {
        to {
          transform: scale(2.5);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    // Add ripple styles
    addRippleStyles();
    
    // Create the toggle button
    const themeToggle = document.createElement('div');
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('title', 'Toggle dark/light mode');
    themeToggle.setAttribute('aria-label', 'Toggle dark/light mode');
    themeToggle.setAttribute('role', 'button');
    themeToggle.setAttribute('tabindex', '0');
    document.body.appendChild(themeToggle);
    
    // Add click event
    themeToggle.addEventListener('click', toggleTheme);
    
    // Also allow keyboard activation
    themeToggle.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme.call(this);
      }
    });
    
    // Apply initial theme without animation on first load
    applyTheme(getThemePreference(), false);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light', true);
      }
    });
  });
})(); 