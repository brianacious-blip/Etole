// Three.js Cinematic Background
import * as THREE from 'three';

class CinematicBackground {
  constructor() {
    this.canvas = document.getElementById('three-canvas');
    if (!this.canvas) return;
    
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });
    
    this.particles = [];
    this.mouseX = 0;
    this.mouseY = 0;
    
    this.init();
    this.animate();
    this.handleResize();
  }
  
  init() {
    // Set renderer properties
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Camera position
    this.camera.position.z = 50;
    
    // Create particles
    this.createParticles();
    
    // Mouse movement listener
    document.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX - window.innerWidth / 2) * 0.05;
      this.mouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    });
  }
  
  createParticles() {
    const particleCount = 200;
    const geometry = new THREE.SphereGeometry(0.3, 8, 8);
    
    // Iridescent colors
    const colors = [
      0x6B5BFF, // Purple
      0x9D4EDD, // Magenta
      0x00B4D8, // Cyan
      0x00F5D4, // Teal
      0xC9893A  // Gold
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        transparent: true,
        opacity: 0.6
      });
      
      const particle = new THREE.Mesh(geometry, material);
      
      // Random position
      particle.position.x = (Math.random() - 0.5) * 100;
      particle.position.y = (Math.random() - 0.5) * 100;
      particle.position.z = (Math.random() - 0.5) * 50;
      
      // Random velocity
      particle.userData = {
        velocityX: (Math.random() - 0.5) * 0.05,
        velocityY: (Math.random() - 0.5) * 0.05,
        velocityZ: (Math.random() - 0.5) * 0.05
      };
      
      this.scene.add(particle);
      this.particles.push(particle);
    }
    
    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);
  }
  
  animate() {
    requestAnimationFrame(() => this.animate());
    
    // Animate particles
    this.particles.forEach((particle, index) => {
      // Move particle
      particle.position.x += particle.userData.velocityX;
      particle.position.y += particle.userData.velocityY;
      particle.position.z += particle.userData.velocityZ;
      
      // Mouse interaction
      particle.position.x += (this.mouseX - particle.position.x) * 0.001;
      particle.position.y += (-this.mouseY - particle.position.y) * 0.001;
      
      // Boundary check
      if (Math.abs(particle.position.x) > 50) particle.userData.velocityX *= -1;
      if (Math.abs(particle.position.y) > 50) particle.userData.velocityY *= -1;
      if (Math.abs(particle.position.z) > 25) particle.userData.velocityZ *= -1;
      
      // Pulse effect
      const scale = 1 + Math.sin(Date.now() * 0.001 + index) * 0.2;
      particle.scale.set(scale, scale, scale);
    });
    
    // Rotate scene slightly
    this.scene.rotation.y += 0.0005;
    this.scene.rotation.x += 0.0002;
    
    // Smooth camera movement
    this.camera.position.x += (this.mouseX * 0.5 - this.camera.position.x) * 0.02;
    this.camera.position.y += (-this.mouseY * 0.5 - this.camera.position.y) * 0.02;
    this.camera.lookAt(this.scene.position);
    
    this.renderer.render(this.scene, this.camera);
  }
  
  handleResize() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CinematicBackground());
} else {
  new CinematicBackground();
}
