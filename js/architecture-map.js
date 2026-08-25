document.addEventListener('DOMContentLoaded', () => {
  const nodes = {
    frontend: {
      title: 'Frontend / Client Layer',
      tech: 'Tailwind CSS • Bootstrap • JavaScript • HTML5 • CSS3',
      description: 'The user-facing application interface is built as a responsive Single Page feeling experience. It utilizes Tailwind CSS and Bootstrap grids for a clean interface, while custom JavaScript drives client-side interactions, cart state updates, dynamic search sorting, and asynchronous requests to the Laravel backend API without full page reloads.',
      highlight: 'Key Features: Asynchronous shopping cart drawer, interactive rating system, responsive dashboard menus, instant checkout validation.'
    },
    backend: {
      title: 'Backend / Application Engine',
      tech: 'Laravel Framework • PHP • AI Chatbot API',
      description: 'The core business logic runs on the robust PHP Laravel framework. It controls routing, secure authentication, session management, and middleware for role-based permissions (User vs. Admin). Controllers coordinate product catalog manipulation, checkout workflows, return requests, and webhook endpoints for shipping updates. It also embeds an OpenAI/Gemini API integration to power the helpful chatbot.',
      highlight: 'Key Features: Secure CSRF/XSS protection, role-based access controllers, email notification triggers, automated return request processing.'
    },
    database: {
      title: 'Database / Persistence Layer',
      tech: 'MySQL Database • Relational Schema • Eloquent ORM',
      description: 'A structured relational MySQL database handles data persistence. Database tables are highly normalized for users, roles, products, orders, order items, wishlists, reviews, and chat history. Integrity is maintained via foreign key constraints, and Laravel Eloquent ORM provides secure, sanitized queries preventing SQL injections.',
      highlight: 'Key Features: Indexed search queries, transaction rollbacks for checkout, cascade deletions for user accounts, soft deletes for inventory tracking.'
    }
  };

  const svgNodes = {
    frontend: document.getElementById('node-frontend'),
    backend: document.getElementById('node-backend'),
    database: document.getElementById('node-database')
  };

  const path1 = document.getElementById('flow-path-1');
  const path2 = document.getElementById('flow-path-2');

  const panelTitle = document.getElementById('arch-panel-title');
  const panelTech = document.getElementById('arch-panel-tech');
  const panelDesc = document.getElementById('arch-panel-desc');
  const panelHighlight = document.getElementById('arch-panel-highlight');

  if (!svgNodes.frontend || !panelTitle) return;

  function updatePanel(key) {
    const data = nodes[key];
    if (!data) return;

    // Fade out panel briefly
    const panel = document.getElementById('arch-detail-panel');
    panel.style.opacity = '0.3';
    panel.style.transform = 'translateY(5px)';

    setTimeout(() => {
      panelTitle.textContent = data.title;
      panelTech.textContent = data.tech;
      panelDesc.textContent = data.description;
      panelHighlight.textContent = data.highlight;

      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 200);

    // Update active node styling
    Object.keys(svgNodes).forEach(k => {
      const g = svgNodes[k];
      if (k === key) {
        g.querySelector('rect').setAttribute('stroke', '#00f0ff');
        g.querySelector('rect').setAttribute('stroke-width', '2.5');
        g.querySelector('rect').style.fill = 'rgba(0, 240, 255, 0.08)';
      } else {
        g.querySelector('rect').setAttribute('stroke', 'rgba(255, 255, 255, 0.15)');
        g.querySelector('rect').setAttribute('stroke-width', '1.5');
        g.querySelector('rect').style.fill = 'rgba(13, 13, 15, 0.9)';
      }
    });

    // Speed up path pulses depending on focused area
    if (key === 'frontend') {
      path1.style.animationDuration = '1s'; // Fast client -> server data rate
      path2.style.animationDuration = '3s';
    } else if (key === 'backend') {
      path1.style.animationDuration = '1.5s';
      path2.style.animationDuration = '1.5s';
    } else if (key === 'database') {
      path1.style.animationDuration = '3s';
      path2.style.animationDuration = '1s'; // Fast server -> DB querying
    }
  }

  // Bind click/hover listeners
  Object.keys(svgNodes).forEach(key => {
    const element = svgNodes[key];
    if (element) {
      // Hover interaction
      element.addEventListener('mouseenter', () => updatePanel(key));
      element.addEventListener('click', () => updatePanel(key));
    }
  });

  // Set default panel information to Backend (core of PHP portfolio)
  updatePanel('backend');
});
