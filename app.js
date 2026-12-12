// Gulf Dream IT — Shared Multi-Page Interactions

const SOLUTIONS = {
  d365: {
    tag: 'CORE CLOUD ERP & CRM',
    title: 'Microsoft Dynamics 365 (Core & E-Invoice Compliance)',
    desc: 'Unified cloud ERP and CRM applications delivering intelligent business operations and built-in ZATCA E-Invoice compliance.',
    points: ['Real-time AI-driven operational insights', 'Phase 2 ZATCA Fatoora E-Invoice readiness', 'Seamless Microsoft 365 & Azure integration']
  },
  fo: {
    tag: 'ENTERPRISE FINANCE & SUPPLY CHAIN',
    title: 'Dynamics 365 Finance & Operations',
    desc: 'Enterprise-grade financial management, supply chain automation, and real-time global reporting across multi-entity organizations.',
    points: ['Automated financial consolidation', 'Predictive supply chain & inventory control', 'Multi-currency & multi-entity governance']
  },
  retail: {
    tag: 'OMNICHANNEL COMMERCE',
    title: 'Dynamics 365 for Retail',
    desc: 'Omnichannel retail management connecting merchandising, inventory, store operations, and customer engagement.',
    points: ['Unified e-commerce & warehouse sync', 'Real-time stock visibility across branches', 'Pairs seamlessly with Perk digital loyalty']
  },
  project: {
    tag: 'PROJECT-CENTRIC ERP',
    title: 'Dynamics 365 for Project Operations',
    desc: 'End-to-end project visibility connecting sales, resourcing, project management, and accounting.',
    points: ['Resource scheduling & utilization tracking', 'Automated time, expense & milestone billing', 'Real-time project profitability analytics']
  },
  axgp: {
    tag: 'PROVEN ENTERPRISE & MID-MARKET ERP',
    title: 'Microsoft Dynamics AX & Dynamics GP',
    desc: 'Robust ERP for complex manufacturing and multi-site operations (AX), alongside reliable financial management for growing mid-market organizations (GP).',
    points: ['Discrete, process & lean manufacturing', 'Core general ledger & cash flow control', 'Smooth upgrade path to Dynamics 365']
  },
  crmbi: {
    tag: 'CUSTOMER ENGAGEMENT & ANALYTICS',
    title: 'CRM Solutions & Power BI',
    desc: 'Customer relationship management engineered to streamline sales pipelines, paired with interactive Power BI role-based dashboards.',
    points: ['360-degree customer & account profiles', 'Live executive & departmental dashboards', 'Automated scheduled financial reporting']
  },
  odoozoho: {
    tag: 'ECOSYSTEM ALIGNMENT',
    title: 'Odoo & Zoho Ecosystem Alignment',
    desc: 'For organizations running Odoo or Zoho alongside Microsoft or retail workflows, Gulf Dream IT advises on reporting, process alignment, and loyalty integration.',
    points: ['Cross-system financial & operational reporting', 'Workflow alignment with Perk digital loyalty', 'Structured migration & advisory support']
  }
};

const PERK_FORMATS = {
  stamp: {
    name: 'Stamp Card',
    useCase: 'Simple "buy a set number, get one free" loyalty programs.',
    brand: 'Artisan Roastery Riyadh',
    wallet: 'APPLE WALLET',
    metric: '6 / 8 Stamps',
    sub: '2 visits away from your free specialty coffee',
    code: 'PERK-STMP-8492'
  },
  reward: {
    name: 'Reward (Points) Card',
    useCase: 'Earn points per purchase and redeem for curated rewards.',
    brand: 'Gulf Retail Group',
    wallet: 'GOOGLE WALLET',
    metric: '2,450 Points',
    sub: 'Redeemable for SAR 120 in-store reward',
    code: 'PERK-PTS-3310'
  },
  membership: {
    name: 'Membership Card',
    useCase: 'VIP tiers and exclusive member-only perks.',
    brand: 'Executive Salon VIP',
    wallet: 'APPLE WALLET',
    metric: 'Gold Tier Member',
    sub: 'Priority booking + 15% member privilege',
    code: 'PERK-VIP-9021'
  },
  discount: {
    name: 'Discount Card',
    useCase: 'Ongoing or high-converting first-visit discounts.',
    brand: 'Al Murraba Bistro',
    wallet: 'GOOGLE WALLET',
    metric: '20% Off First Visit',
    sub: 'Instant wallet pass for new walk-in guests',
    code: 'PERK-DISC-1104'
  },
  cashback: {
    name: 'Cashback Card',
    useCase: 'Return a percentage of every purchase as store credit for the next visit.',
    brand: 'Riyadh Boutique',
    wallet: 'APPLE WALLET',
    metric: 'SAR 85.00 Cashback',
    sub: '5% earned automatically on every order',
    code: 'PERK-CASH-5528'
  },
  coupon: {
    name: 'Coupon Card',
    useCase: 'Trackable promotional offers engineered to attract new walk-in customers.',
    brand: 'Weekend Bakery',
    wallet: 'GOOGLE WALLET',
    metric: 'Buy 1 Get 1 Free',
    sub: 'Valid this weekend • Scan at counter',
    code: 'PERK-CPN-7741'
  },
  multipass: {
    name: 'Multipass Card',
    useCase: 'Prepaid service packages (bundled salon, spa, or fitness sessions).',
    brand: 'FitStudio KSA',
    wallet: 'APPLE WALLET',
    metric: '7 / 10 Sessions Left',
    sub: 'Prepaid 10-class wellness bundle (SAR 950)',
    code: 'PERK-MP-4409'
  },
  gift: {
    name: 'Gift Card',
    useCase: 'Branded digital gift cards sent straight to the recipient\'s smartphone wallet.',
    brand: 'Luxury Spa & Care',
    wallet: 'GOOGLE WALLET',
    metric: 'SAR 500.00 Balance',
    sub: 'Shareable digital gift pass',
    code: 'PERK-GIFT-6612'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Solutions page tabs
  const solTabs = document.getElementById('solutionTabs');
  const solPanel = document.getElementById('solutionPanel');
  if (solTabs && solPanel) {
    const renderSol = (key) => {
      const s = SOLUTIONS[key];
      if (!s) return;
      solPanel.innerHTML = `
        <span class="mono-tag">[${s.tag}]</span>
        <h2 class="section__title">${s.title}</h2>
        <p style="margin-bottom:20px;">${s.desc}</p>
        <ul style="display:flex; flex-direction:column; gap:8px; margin-bottom:24px; color:var(--ink-secondary); font-size:0.9375rem;">
          ${s.points.map(p => `<li>• ${p}</li>`).join('')}
        </ul>
        <a href="contact.html" class="btn btn--primary">Request ${s.title} Assessment →</a>
      `;
    };
    renderSol('d365');
    solTabs.querySelectorAll('.pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        solTabs.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderSol(btn.dataset.sol);
      });
    });
  }

  // Perk 8-Card Simulator
  const perkTabs = document.getElementById('perkSimulatorTabs');
  const perkDetails = document.getElementById('perkFormatDetails');
  const perkPreview = document.getElementById('perkWalletPreview');
  if (perkTabs && perkDetails && perkPreview) {
    const renderPerk = (key) => {
      const f = PERK_FORMATS[key];
      if (!f) return;
      perkDetails.innerHTML = `
        <span class="mono-tag mono-tag--perk">[WALLET FORMAT]</span>
        <h3 class="card__title" style="font-size:1.5rem;">${f.name}</h3>
        <p class="card__desc" style="margin-bottom:20px;">${f.useCase}</p>
        <a href="contact.html?solution=perk" class="btn btn--perk">Launch ${f.name} →</a>
      `;
      perkPreview.innerHTML = `
        <div class="wallet-pass__header">
          <span style="font-weight:700; font-size:1rem;">${f.brand}</span>
          <span class="wallet-pass__badge">${f.wallet}</span>
        </div>
        <div style="font-family:var(--font-mono); font-size:0.75rem; opacity:0.8;">${f.name.toUpperCase()}</div>
        <div class="wallet-pass__metric">${f.metric}</div>
        <div style="font-size:0.875rem; opacity:0.9;">${f.sub}</div>
        <div class="wallet-pass__qr">
          <span>[QR SCANNER READY]</span>
          <span>${f.code}</span>
        </div>
      `;
    };
    renderPerk('stamp');
    perkTabs.querySelectorAll('.pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        perkTabs.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderPerk(btn.dataset.format);
      });
    });
  }

  // Contact page pre-selection & form submit
  const solutionSelect = document.getElementById('solution');
  if (solutionSelect && window.location.search.includes('solution=perk')) {
    solutionSelect.value = 'Perk by UMIUS Digital Loyalty';
  }

  const form = document.getElementById('consultationForm');
  const feedback = document.getElementById('formFeedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.style.display = 'block';
      form.reset();
    });
  }
});
