// Custom Cursor Implementation
class CustomCursor {
  constructor() {
    this.cursor = document.querySelector('.cursor');
    this.cursorCore = document.querySelector('.cursor-core');
    this.cursorGlow = document.querySelector('.cursor-glow');
    
    if (!this.cursor) return;
    
    this.mouseX = 0;
    this.mouseY = 0;
    this.coreX = 0;
    this.coreY = 0;
    this.glowX = 0;
    this.glowY = 0;
    
    this.init();
  }
  
  init() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.cursorGlow.style.transform = 'translate(-50%, -50%) scale(2)';
        this.cursorGlow.style.borderColor = 'var(--color-iridescent-1)';
      });
      
      el.addEventListener('mouseleave', () => {
        this.cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        this.cursorGlow.style.borderColor = 'var(--color-gold)';
      });
    });
    
    this.animate();
  }
  
  animate() {
    // Smooth follow for core
    this.coreX += (this.mouseX - this.coreX) * 0.2;
    this.coreY += (this.mouseY - this.coreY) * 0.2;
    
    // Delayed follow for glow
    this.glowX += (this.mouseX - this.glowX) * 0.1;
    this.glowY += (this.mouseY - this.glowY) * 0.1;
    
    this.cursorCore.style.left = this.coreX + 'px';
    this.cursorCore.style.top = this.coreY + 'px';
    
    this.cursorGlow.style.left = this.glowX + 'px';
    this.cursorGlow.style.top = this.glowY + 'px';
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize cursor when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CustomCursor());
} else {
  new CustomCursor();
}
