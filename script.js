// Premium Portfolio Interactions for Shahzad MP

document.addEventListener('DOMContentLoaded', () => {
  initSpotlight();
  initStickyHeader();
  initMobileMenu();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModals();
  initContactForm();
  initDashboardShowcase();
});

/* 1. Mouse Spotlight Cursor Tracking */
function initSpotlight() {
  const spotlight = document.getElementById('spotlightGlow');
  if (!spotlight) return;

  // Track mouse coordinates and update CSS custom properties
  document.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
  });
}

/* 2. Sticky Header & Section Active Link Tracking */
function initStickyHeader() {
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    // Add scrolled class for glass background overlay
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Navigation Highlighter
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* 3. Mobile Menu Toggle Control */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate burger line transformations if desired (optional)
    const isActive = navMenu.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', isActive);
  });

  // Close menu when clicking nav links
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

/* 4. Skills Category Grid Tabs */
function initSkillsFilter() {
  const tabButtons = document.querySelectorAll('.skills-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active states on buttons
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      // Filter cards
      skillCards.forEach((card) => {
        const cardCat = card.getAttribute('data-cat');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* 5. Project Grid Categorization Filter */
function initProjectsFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* 6. Dynamic Modal Details Showcase */
const projectDetailsData = {
  projectMotionReader: {
    title: "Motion Reader: AI-Based Stabilized PDF Viewer App",
    category: "AI & Mobile Development",
    timeline: "March 2025 - Present",
    icon: `<svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" stroke-width="1.5" fill="none"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm3 3h6v2H9V9zm0 4h6v2H9v-2z"/></svg>`,
    body: `
      <p><strong>Motion Reader</strong> is an innovative mobile tool developed specifically to address the challenge of reading text on hand-held mobile devices while walking or traveling in vibrating vehicles.</p>
      
      <h4>Technical Architecture & Approach</h4>
      <ul>
        <li><strong>Sensor Fusion:</strong> Leverages high-frequency gyroscope and accelerometer data to predict and detect device movement in 3D space.</li>
        <li><strong>Motion Stabilization:</strong> Translates and adjusts the PDF viewport boundaries in real-time in the opposite direction of the movement to keep the layout stable relative to the user's line of sight.</li>
        <li><strong>Kotlin Core:</strong> Written in Kotlin utilizing low-latency rendering pipelines and custom views in Android Studio for maximum frame rate.</li>
      </ul>

      <h4>Key Features</h4>
      <ul>
        <li>Sub-millisecond sensor updates with custom Kalman filtering.</li>
        <li>Custom calibration setting to adapt to individual walking patterns.</li>
        <li>Optimized PDF parser that maintains rendering quality without lagging.</li>
      </ul>
    `
  },
  projectPowerBI: {
    title: "RetailIQ – End-to-End E-Commerce Sales Analytics Dashboard",
    category: "Data Analytics & Business Intelligence",
    timeline: "June 2026 - July 2026",
    icon: `<svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" stroke-width="1.5" fill="none"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H9v-5h3v5zm4 0h-3V7h3v10z"/></svg>`,
    body: `
      <p><strong>RetailIQ</strong> is an end-to-end sales analytics dashboard developed to perform comprehensive business intelligence and visual data analysis for e-commerce performance metrics.</p>

      <h4>Technical Architecture & Approach</h4>
      <ul>
        <li><strong>Data Aggregation & Modeling:</strong> Structured relational schemas and database queries using SQL to ingest and manage bulk e-commerce transaction data.</li>
        <li><strong>Data Wrangling:</strong> Formulated ETL pipelines in Python and Excel to scrub outliers, resolve missing inputs, and prepare clean tables for visualization.</li>
        <li><strong>DAX & Power BI:</strong> Wrote complex Data Analysis Expressions (DAX) metrics to track growth rates, revenue performance, and dynamic operational statistics.</li>
      </ul>

      <h4>Key Features</h4>
      <ul>
        <li>Full sales analytics overview tracking key business metrics and KPIs.</li>
        <li>Dynamic dashboards with cross-filtering, interactive charts, and business intelligence views.</li>
        <li>Robust data preparation integration combining SQL databases and Excel worksheets.</li>
      </ul>
    `
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('projectModalOverlay');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalIcon = document.getElementById('modalProjectIcon');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalCategory = document.getElementById('modalProjectCategory');
  const modalTimeline = document.getElementById('modalProjectTimeline');
  const modalBody = document.getElementById('modalProjectBody');
  const projectCards = document.querySelectorAll('.project-card');

  if (!modalOverlay || !closeBtn) return;

  function openModal(projectId) {
    const data = projectDetailsData[projectId];
    if (!data) return;

    modalIcon.innerHTML = data.icon;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalTimeline.textContent = data.timeline;
    modalBody.innerHTML = data.body;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop page scrolling
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Resume scrolling
  }

  // Bind click listener on cards
  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      // Don't open if clicked directly on an external href link inside card (if any)
      if (e.target.closest('.project-link-direct')) return;
      
      openModal(card.id);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Handle escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* 7. Animated Contact Form Submission */
function initContactForm() {
  const form = document.getElementById('inquiryForm');
  const submitBtn = document.getElementById('btnSubmitForm');
  
  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check validation (built-in HTML validation matches first)
    if (!form.checkValidity()) return;

    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Sending Message...';
    submitBtn.disabled = true;

    // Simulate server request delay
    setTimeout(() => {
      showToast('Message sent successfully! I will get back to you shortly.');
      
      // Reset Form fields
      form.reset();
      
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

/* Helper: Toast Notifications */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast glass-panel';
  
  toast.innerHTML = `
    <div class="toast-success-icon">
      <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="3" fill="none">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);
  
  // Animate Entrance
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);

  // Auto-Dismiss after 4.5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4500);
}

/* 8. Interactive Dashboard Showcase & SVG Charts */
const dashboardData = {
  model: {
    title: "AI Model Performance",
    sub: "Real-time statistics of the active model training epochs.",
    kpis: [
      { label: "Model F1-Score", val: "0.924", trend: "+1.2%", pos: true },
      { label: "Training Loss", val: "0.142", trend: "-4.8%", pos: false },
      { label: "Data Volumes", val: "14,250", trend: "+12.4%", pos: true }
    ],
    chartTitle: "Epoch Accuracy Trend",
    linePath: "M 87 150 L 167 130 L 247 100 L 327 80 L 407 65 L 487 50",
    dotYs: [150, 130, 100, 80, 65, 50],
    dotVals: ["70% (Epoch 1)", "75% (Epoch 2)", "82% (Epoch 3)", "86% (Epoch 4)", "89% (Epoch 5)", "92.4% (Epoch 6)"],
    barHeights: [90, 110, 130, 140, 145, 160],
    barVals: ["65% actual", "72% actual", "80% actual", "84% actual", "87% actual", "92% actual"],
    gauges: [
      { percent: "90%", offset: 25.1 },
      { percent: "85%", offset: 37.7 }
    ]
  },
  business: {
    title: "RetailIQ E-Commerce Sales",
    sub: "End-to-end sales analytics and business intelligence performance.",
    kpis: [
      { label: "Sales Revenue", val: "$84,200", trend: "+8.3%", pos: true },
      { label: "Average Order Value", val: "$124.50", trend: "+2.1%", pos: true },
      { label: "Clean Records", val: "98,400", trend: "+15.1%", pos: true }
    ],
    chartTitle: "Monthly Sales Volume Trend",
    linePath: "M 87 170 L 167 140 L 247 90 L 327 100 L 407 70 L 487 40",
    dotYs: [170, 140, 90, 100, 70, 40],
    dotVals: ["$45K Sales (Jan)", "$58K Sales (Feb)", "$78K Sales (Mar)", "$74K Sales (Apr)", "$86K Sales (May)", "$98K Sales (Jun)"],
    barHeights: [70, 90, 120, 110, 135, 165],
    barVals: ["$35K Target", "$48K Target", "$68K Target", "$64K Target", "$76K Target", "$90K Target"],
    gauges: [
      { percent: "98%", offset: 5.02 },
      { percent: "94%", offset: 15.07 }
    ]
  },
  sensor: {
    title: "Sensor Fusion Latency",
    sub: "Stabilization latency tracking under simulated phone shaking.",
    kpis: [
      { label: "Process Latency", val: "2.4 ms", trend: "-14.2%", pos: false },
      { label: "Jitter Noise", val: "0.08 G", trend: "-8.5%", pos: false },
      { label: "Stabilized Frames", val: "120 FPS", trend: "+25.0%", pos: true }
    ],
    chartTitle: "Frequency Latency Response",
    linePath: "M 87 180 L 167 160 L 247 130 L 327 90 L 407 75 L 487 60",
    dotYs: [180, 160, 130, 90, 75, 60],
    dotVals: ["4.8ms (10Hz)", "4.2ms (20Hz)", "3.6ms (30Hz)", "2.8ms (40Hz)", "2.5ms (50Hz)", "2.2ms (60Hz)"],
    barHeights: [50, 70, 100, 120, 130, 150],
    barVals: ["3.8ms jitter", "3.2ms jitter", "2.6ms jitter", "1.8ms jitter", "1.5ms jitter", "1.2ms jitter"],
    gauges: [
      { percent: "99%", offset: 2.5 },
      { percent: "89%", offset: 27.6 }
    ]
  }
};

function initDashboardShowcase() {
  const tabs = document.querySelectorAll('.dash-tab-btn');
  const dashTitle = document.getElementById('dashTitle');
  const dashSub = document.getElementById('dashSub');
  const mainChartTitle = document.getElementById('mainChartTitle');
  
  const linePath = document.getElementById('chartLinePath');
  const lineUnderlay = document.getElementById('chartLineUnderlay');
  const dotsGroup = document.getElementById('chartDotsGroup');
  const barsGroup = document.getElementById('chartBarsGroup');
  
  const gaugeCircle1 = document.getElementById('gaugeCircle1');
  const gaugePercent1 = document.getElementById('gaugePercent1');
  const gaugeCircle2 = document.getElementById('gaugeCircle2');
  const gaugePercent2 = document.getElementById('gaugePercent2');

  const tooltip = document.getElementById('chartTooltip');
  const svgContainer = document.getElementById('chartSvgContainer');

  if (!tabs.length || !dashTitle) return;

  function updateDashboard(category) {
    const data = dashboardData[category];
    if (!data) return;

    // 1. Text elements
    dashTitle.textContent = data.title;
    dashSub.textContent = data.sub;
    mainChartTitle.textContent = data.chartTitle;

    // 2. KPI Cards update
    data.kpis.forEach((kpi, idx) => {
      const idx1 = idx + 1;
      const labelEl = document.getElementById(`kpiLabel${idx1}`);
      const valEl = document.getElementById(`kpiValue${idx1}`);
      const trendEl = document.getElementById(`kpiTrend${idx1}`);

      if (labelEl) labelEl.textContent = kpi.label;
      if (valEl) {
        // Simple numeric typing fade transition
        valEl.style.opacity = '0';
        valEl.style.transform = 'translateY(-5px)';
        setTimeout(() => {
          valEl.textContent = kpi.val;
          valEl.style.opacity = '1';
          valEl.style.transform = 'translateY(0)';
        }, 150);
      }
      if (trendEl) {
        trendEl.className = `kpi-trend ${kpi.pos ? 'positive' : 'negative'}`;
        trendEl.innerHTML = `
          <svg viewBox="0 0 24 24"><path d="${kpi.pos ? 'M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z' : 'M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z'}"/></svg>
          <span>${kpi.trend}</span>
        `;
      }
    });

    // 3. SVG Line update
    if (linePath && lineUnderlay) {
      linePath.setAttribute('d', data.linePath);
      lineUnderlay.setAttribute('d', data.linePath);
    }

    // 4. Dot positions update
    const dots = dotsGroup.querySelectorAll('circle');
    dots.forEach((dot, idx) => {
      const y = data.dotYs[idx];
      dot.setAttribute('cy', y);
      dot.setAttribute('data-val', data.dotVals[idx]);
    });

    // 5. Bar positions update
    const bars = barsGroup.querySelectorAll('rect');
    bars.forEach((bar, idx) => {
      const height = data.barHeights[idx];
      const y = 190 - height;
      bar.setAttribute('y', y);
      bar.setAttribute('height', height);
      bar.setAttribute('data-val', data.barVals[idx]);
    });

    // 6. Gauge Update
    if (gaugeCircle1 && gaugePercent1) {
      gaugeCircle1.style.strokeDashoffset = data.gauges[0].offset;
      gaugePercent1.textContent = data.gauges[0].percent;
    }
    if (gaugeCircle2 && gaugePercent2) {
      gaugeCircle2.style.strokeDashoffset = data.gauges[1].offset;
      gaugePercent2.textContent = data.gauges[1].percent;
    }
  }

  // Bind tab click triggers
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      updateDashboard(tab.getAttribute('data-dash'));
    });
  });

  // Bind tooltip hover tracking for line dots and bar rects
  function setupHoverTooltip(element) {
    element.addEventListener('mouseenter', (e) => {
      const val = e.target.getAttribute('data-val');
      if (!val) return;

      tooltip.textContent = val;
      tooltip.classList.add('show');
    });

    element.addEventListener('mousemove', (e) => {
      // Find coordinates relative to container
      const containerRect = svgContainer.getBoundingClientRect();
      const x = e.clientX - containerRect.left;
      const y = e.clientY - containerRect.top;

      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    });

    element.addEventListener('mouseleave', () => {
      tooltip.classList.remove('show');
    });
  }

  // Attach hover events to bars and dots
  const hoverElements = [...dotsGroup.querySelectorAll('circle'), ...barsGroup.querySelectorAll('rect')];
  hoverElements.forEach(setupHoverTooltip);
}
