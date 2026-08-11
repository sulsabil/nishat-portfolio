/**
 * Hero Section — Minimal Parallax Script
 * ==========================================
 * 
 * HOW TO ADD TO WORDPRESS:
 * 
 * Option 1: Via a plugin like "Insert Headers and Footers"
 *   - Go to Settings → Insert Headers and Footers
 *   - Paste this script wrapped in <script> tags into "Scripts in Footer"
 * 
 * Option 2: Via Elementor HTML Widget
 *   - Add an HTML widget at the end of your hero section
 *   - Paste this script wrapped in <script> tags
 * 
 * Option 3: Via child theme's functions.php
 *   - Enqueue this as a separate .js file
 * 
 * This script adds a subtle mouse-follow parallax effect to the hero image.
 * It is ~25 lines, uses requestAnimationFrame, and auto-disables on mobile
 * and when prefers-reduced-motion is active.
 */

document.addEventListener('DOMContentLoaded', function() {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = window.matchMedia('(min-width: 1025px)').matches;
  if (reduced || !desktop) return;

  var el = document.getElementById('hero-image-parallax');
  if (!el) return;

  var tX = 0, tY = 0, cX = 0, cY = 0, raf;

  document.addEventListener('mousemove', function(e) {
    var hw = window.innerWidth / 2;
    var hh = window.innerHeight / 2;
    tX = (e.clientX - hw) / hw * 8;
    tY = (e.clientY - hh) / hh * 6;
  }, { passive: true });

  function tick() {
    cX += (tX - cX) * 0.08;
    cY += (tY - cY) * 0.08;
    el.style.transform = 'translateX(' + cX + 'px) translateY(' + cY + 'px)';
    raf = requestAnimationFrame(tick);
  }

  // Start after entrance animation completes (~1.8s)
  setTimeout(function() {
    el.classList.remove('hero-float');
    tick();
  }, 1800);

  document.addEventListener('visibilitychange', function() {
    if (document.hidden) cancelAnimationFrame(raf);
    else tick();
  });
});
