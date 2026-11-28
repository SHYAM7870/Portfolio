document.addEventListener('DOMContentLoaded', () => {
  const architectures = {
    quigly: {
      heading: 'QUIGLY SYSTEM ARCHITECTURE',
      subtitle: 'Hover or click any layer to inspect how Quigly coordinates storefront interactions, Laravel auth/AI logic, and MySQL persistence.',
      nodes: {
        frontend: {
          labelTop: 'CLIENT / VIEW',
          labelLine1: 'Bootstrap & Tailwind',
          labelLine2: 'JS Cart & Wishlist',
          title: 'Frontend / Storefront Layer',
          tech: 'HTML5 • CSS3 • Bootstrap • JavaScript',
          description:
            'Responsive retail interface built for smooth desktop and mobile shopping. JavaScript powers dynamic cart updates, wishlist toggles, product reviews, saved-address selection, and real-time AI support chat widgets without jarring page reloads.',
          highlight: 'Key Modules: Responsive catalog grid, cart & wishlist state, saved-address manager, live order tracker.'
        },
        backend: {
          labelTop: 'LARAVEL ENGINE',
          labelLine1: 'PHP Auth & RBAC',
          labelLine2: 'AI Support Chatbot',
          title: 'Backend / Laravel Application Engine',
          tech: 'Laravel • PHP • Role Middleware • AI Support Integration',
          description:
            'Central PHP/Laravel engine governing routing, authentication guards, and role-based access control between Customers and Admins. Coordinates product/inventory management, order lifecycle, return/refund workflows, homepage asset controls, and AI-powered customer support.',
          highlight: 'Key Modules: Admin & Customer RBAC, return/refund ticketing, homepage asset manager, AI support routing.'
        },
        database: {
          labelTop: 'MYSQL STORE',
          labelLine1: 'Normalized Schema',
          labelLine2: 'Orders & Inventory',
          title: 'Database / Persistence Layer',
          tech: 'MySQL • Relational Schema • Foreign Keys',
          description:
            'Structured MySQL schema storing users, saved addresses, products, inventory stock, orders, order items, reviews, wishlists, and return/refund requests with foreign-key integrity and safe parameterized queries.',
          highlight: 'Key Modules: Transactional order commits, inventory stock sync, review aggregations, audit-ready refund logs.'
        }
      }
    },
    smartmedtrack: {
      heading: 'SMARTMEDTRACK ARCHITECTURE',
      subtitle: 'In-development medicine supply-chain architecture connecting Admin, Manufacturer, Distributor, and Pharmacy workflows.',
      nodes: {
        frontend: {
          labelTop: 'ROLE PORTALS',
          labelLine1: '4-Role Dashboards',
          labelLine2: 'Batch & Scan Views',
          title: 'Multi-Role Portal Layer',
          tech: 'Laravel Blade • Responsive UI • Role Dashboards',
          description:
            'Dedicated workspace views tailored for each supply-chain participant: Admin oversight, Manufacturer batch registration, Distributor dispatch logging, and Pharmacy stock verification.',
          highlight: 'Key Modules: Role-specific dashboards, batch lookup views, supply-chain status timelines.'
        },
        backend: {
          labelTop: 'TRACE ENGINE',
          labelLine1: 'RBAC & Batch Logic',
          labelLine2: 'Audit & Reporting',
          title: 'Laravel Traceability & Workflow Engine',
          tech: 'Laravel • PHP • Role-Based Access Control',
          description:
            'Enforces strict permission boundaries across Admin, Manufacturer, Distributor, and Pharmacy accounts. Validates batch transitions, logs handoffs, and generates structured compliance reports.',
          highlight: 'Key Modules: 4-tier RBAC middleware, medicine & batch lifecycle rules, traceability & audit trail APIs.'
        },
        database: {
          labelTop: 'AUDIT MYSQL',
          labelLine1: 'Batches & Chain',
          labelLine2: 'Traceability Logs',
          title: 'Traceability & Audit MySQL Store',
          tech: 'MySQL • Relational Batch Ledger • Audit Tables',
          description:
            'Stores medicine registries, batch identifiers, expiry metadata, supply-chain transfer events, and immutable audit entries so every unit can be traced from manufacture to pharmacy.',
          highlight: 'Key Modules: Batch genealogy tables, transfer checkpoints, immutable audit & reporting logs.'
        }
      }
    }
  };

  let currentProject = 'quigly';
  let currentNodeKey = 'backend';

  const svgNodes = {
    frontend: document.getElementById('node-frontend'),
    backend: document.getElementById('node-backend'),
    database: document.getElementById('node-database')
  };

  const path1 = document.getElementById('flow-path-1');
  const path2 = document.getElementById('flow-path-2');
  const archHeading = document.getElementById('arch-heading');
  const archSubtitle = document.getElementById('arch-subtitle');
  const panelTitle = document.getElementById('arch-panel-title');
  const panelTech = document.getElementById('arch-panel-tech');
  const panelDesc = document.getElementById('arch-panel-desc');
  const panelHighlight = document.getElementById('arch-panel-highlight');
  const projectBtns = document.querySelectorAll('[data-arch-project]');

  if (!svgNodes.frontend || !panelTitle) return;

  function getThemeColors() {
    const isDark = document.documentElement.classList.contains('dark');
    return {
      activeStroke: isDark ? '#00f0ff' : '#2563eb',
      activeFill: isDark ? 'rgba(0, 240, 255, 0.10)' : 'rgba(37, 99, 235, 0.08)',
      idleStroke: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.16)',
      idleFill: isDark ? 'rgba(13, 13, 15, 0.92)' : 'rgba(255, 255, 255, 0.96)',
      titleFill: isDark ? '#ffffff' : '#0f172a',
      subFill: isDark ? '#a3a3a3' : '#475569',
      pathStroke: isDark ? '#00f0ff' : '#2563eb'
    };
  }

  function refreshSvgLabels() {
    const arch = architectures[currentProject];
    const colors = getThemeColors();
    if (archHeading) archHeading.textContent = arch.heading;
    if (archSubtitle) archSubtitle.textContent = arch.subtitle;
    if (path1) path1.setAttribute('stroke', colors.pathStroke);
    if (path2) path2.setAttribute('stroke', colors.pathStroke);

    Object.keys(svgNodes).forEach(k => {
      const g = svgNodes[k];
      const nodeData = arch.nodes[k];
      if (!g || !nodeData) return;
      const texts = g.querySelectorAll('text');
      if (texts[0]) {
        texts[0].textContent = nodeData.labelTop;
        texts[0].setAttribute('fill', colors.titleFill);
      }
      if (texts[1]) {
        texts[1].textContent = nodeData.labelLine1;
        texts[1].setAttribute('fill', colors.subFill);
      }
      if (texts[2]) {
        texts[2].textContent = nodeData.labelLine2;
        texts[2].setAttribute('fill', colors.subFill);
      }
    });
  }

  function updatePanel(key) {
    currentNodeKey = key;
    const arch = architectures[currentProject];
    const data = arch.nodes[key];
    if (!data) return;

    const colors = getThemeColors();
    const panel = document.getElementById('arch-detail-panel');
    if (panel) {
      panel.style.opacity = '0.4';
      panel.style.transform = 'translateY(4px)';
    }

    setTimeout(() => {
      panelTitle.textContent = data.title;
      panelTech.textContent = data.tech;
      panelDesc.textContent = data.description;
      panelHighlight.textContent = data.highlight;

      if (panel) {
        panel.style.opacity = '1';
        panel.style.transform = 'translateY(0)';
      }
    }, 150);

    Object.keys(svgNodes).forEach(k => {
      const g = svgNodes[k];
      if (!g) return;
      const rect = g.querySelector('rect');
      if (!rect) return;
      if (k === key) {
        rect.setAttribute('stroke', colors.activeStroke);
        rect.setAttribute('stroke-width', '2.5');
        rect.style.fill = colors.activeFill;
      } else {
        rect.setAttribute('stroke', colors.idleStroke);
        rect.setAttribute('stroke-width', '1.5');
        rect.style.fill = colors.idleFill;
      }
    });

    if (path1 && path2) {
      if (key === 'frontend') {
        path1.style.animationDuration = '1s';
        path2.style.animationDuration = '2.8s';
      } else if (key === 'backend') {
        path1.style.animationDuration = '1.4s';
        path2.style.animationDuration = '1.4s';
      } else if (key === 'database') {
        path1.style.animationDuration = '2.8s';
        path2.style.animationDuration = '1s';
      }
    }
  }

  Object.keys(svgNodes).forEach(key => {
    const element = svgNodes[key];
    if (element) {
      element.addEventListener('mouseenter', () => updatePanel(key));
      element.addEventListener('click', () => updatePanel(key));
    }
  });

  projectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const proj = btn.getAttribute('data-arch-project');
      if (!architectures[proj]) return;
      currentProject = proj;
      projectBtns.forEach(b => b.classList.toggle('active', b === btn));
      refreshSvgLabels();
      updatePanel(currentNodeKey);
    });
  });

  window.addEventListener('themechanged', () => {
    refreshSvgLabels();
    updatePanel(currentNodeKey);
  });

  refreshSvgLabels();
  updatePanel('backend');
});
