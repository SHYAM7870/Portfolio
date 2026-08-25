class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.dots = [];
    this.mouse = { x: null, y: null, radius: 120 };
    this.animationFrameId = null;
    this.theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

    this.init();
    this.bindEvents();
    this.animate();
  }

  init() {
    this.resizeCanvas();
    this.createSystem();
  }

  resizeCanvas() {
    this.width = this.canvas.width = this.canvas.parentElement.clientWidth;
    this.height = this.canvas.height = this.canvas.parentElement.clientHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resizeCanvas();
      this.createSystem();
    });

    window.addEventListener('themechanged', (e) => {
      this.theme = e.detail.theme;
    });

    // Track mouse within parent container coordinates
    const container = this.canvas.parentElement;
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    container.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  createSystem() {
    this.particles = [];
    this.dots = [];

    // 1. Constellation Particles (for Hero floating elements)
    const particleCount = Math.min(60, Math.floor((this.width * this.height) / 18000));
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    // 2. Warpable Background Dot Grid
    const spacing = 40;
    for (let x = spacing / 2; x < this.width; x += spacing) {
      for (let y = spacing / 2; y < this.height; y += spacing) {
        this.dots.push({
          x: x,
          y: y,
          baseX: x,
          baseY: y,
          radius: 1,
          alpha: 0.12
        });
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Select colors based on theme
    const isDark = this.theme === 'dark';
    const dotColor = isDark ? '255, 255, 255' : '15, 23, 42';
    const accentColor = isDark ? '0, 240, 255' : '37, 99, 235';

    // --- Draw and Warp Grid Dots ---
    this.ctx.fillStyle = `rgba(${dotColor}, 1)`;
    for (let i = 0; i < this.dots.length; i++) {
      const dot = this.dots[i];

      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = this.mouse.x - dot.baseX;
        const dy = this.mouse.y - dot.baseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.mouse.radius) {
          // Push dots away from mouse
          const force = (this.mouse.radius - distance) / this.mouse.radius;
          const angle = Math.atan2(dy, dx);
          const pushX = Math.cos(angle) * force * 15;
          const pushY = Math.sin(angle) * force * 15;

          // Interpolate to pushed position
          dot.x += (dot.baseX - pushX - dot.x) * 0.1;
          dot.y += (dot.baseY - pushY - dot.y) * 0.1;
          dot.alpha = 0.12 + force * 0.35; // Brighten near mouse
        } else {
          // Return to base position
          dot.x += (dot.baseX - dot.x) * 0.1;
          dot.y += (dot.baseY - dot.y) * 0.1;
          dot.alpha += (0.12 - dot.alpha) * 0.1;
        }
      } else {
        // Return to base position
        dot.x += (dot.baseX - dot.x) * 0.1;
        dot.y += (dot.baseY - dot.y) * 0.1;
        dot.alpha += (0.12 - dot.alpha) * 0.1;
      }

      this.ctx.beginPath();
      this.ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${dotColor}, ${dot.alpha})`;
      this.ctx.fill();
    }

    // --- Draw and Connect Constellation Particles ---
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around bounds
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      // Pulse alpha subtly
      p.alpha += (Math.random() - 0.5) * 0.02;
      p.alpha = Math.max(0.1, Math.min(0.6, p.alpha));

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${accentColor}, ${p.alpha})`;
      this.ctx.fill();

      // Connect with other particles and mouse
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const alpha = (100 - dist) / 100 * 0.12;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(${accentColor}, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }

      // Connect to mouse
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.mouse.radius) {
          const alpha = (this.mouse.radius - dist) / this.mouse.radius * 0.2;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.strokeStyle = `rgba(${accentColor}, ${alpha})`;
          this.ctx.lineWidth = 0.75;
          this.ctx.stroke();
        }
      }
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}

// Initialize on window load
window.addEventListener('load', () => {
  new ParticleSystem('particles-canvas');
});
