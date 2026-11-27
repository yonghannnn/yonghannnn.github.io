(() => {
  const OWNER = 'yonghannnn';
  const CONTACT_EMAIL = 'sakuraaaaaa0406@gmail.com';

  // 关联站点配置：后续新增网站只需在这里追加一项即可自动排版展示
  const LINKED_SITES = [
    {
      id: 'cluster',
      url: 'https://probe.sakuraluv.me',
      domain: 'probe.sakuraluv.me',
      icon: 'server',
      badge: 'CLUSTER',
      live: true,
      zh: {
        title: '服务器集群',
        description: '自建服务器集群监控探针，实时查看多节点在线状态、系统负载与网络延迟。',
        cta: '进入集群探针'
      },
      en: {
        title: 'Server Cluster',
        description: 'Self-hosted server cluster probe for real-time node availability, status telemetry, and infrastructure monitoring.',
        cta: 'Open Cluster Probe'
      }
    }
  ];

  const I18N = {
    zh: {
      pageTitle: 'Yonghan Li · 个人主页',
      'nav.about': '关于',
      'nav.research': '研究',
      'nav.projects': '项目',
      'nav.sites': '站点',
      'nav.connect': '联系',
      'hero.badge': '哈尔滨工业大学 · 仪器专业本硕 · 超声无损检测',
      'hero.greeting': '你好，我是',
      'hero.lead': '就读于哈尔滨工业大学仪器专业（本硕），预计 2029 年毕业，研究方向为超声无损检测（Ultrasonic NDT）。这里用来记录我的学习轨迹、工程探索与公开代码项目。',
      'hero.ctaProjects': '浏览公开项目',
      'hero.ctaEmail': '邮件联系',
      'hero.ctaGithub': 'GitHub',
      'hero.metaSchool': '哈尔滨工业大学 (HIT)',
      'hero.metaResearch': '超声无损检测',
      'hero.metaGrad': '预计 2029 毕业',
      'card.role': '仪器专业 · 本硕在读',
      'card.labelInst': 'INSTITUTION',
      'card.valInst': '哈尔滨工业大学',
      'card.labelProgram': 'PROGRAM',
      'card.valProgram': '仪器专业 · 本硕',
      'card.labelResearch': 'RESEARCH',
      'card.valResearch': '超声无损检测',
      'card.labelGrad': 'EXPECTED',
      'card.valGrad': '2029',
      'overview.title': '关于、教育与研究',
      'about.kicker': '关于我',
      'about.heading': '聚焦超声无损检测，持续打磨仪器与代码能力',
      'about.body': '你好，我是 Yonghan Li，目前就读于哈尔滨工业大学仪器专业（本硕），预计 2029 年毕业，研究方向为超声无损检测（Ultrasonic NDT）。我希望通过这个主页持续记录自己的课程学习、实验探索与个人项目，并将有价值的代码公开分享在这里。',
      'about.tag0': '超声无损检测',
      'about.tag1': '哈尔滨工业大学',
      'about.tag2': '仪器专业（本硕）',
      'about.tag3': 'Class of 2029',
      'edu.kicker': '教育背景',
      'edu.school': '哈尔滨工业大学',
      'edu.degree': '仪器专业 · 本硕在读',
      'edu.status': '在读 · In Progress',
      'edu.year': '预计 2029 毕业',
      'edu.stage1': '专业基础与工程实践',
      'edu.stage2': '2029',
      'research.kicker': '研究方向',
      'research.title': '超声无损检测',
      'research.subtitle': 'Ultrasonic Nondestructive Testing',
      'research.desc': '围绕超声无损检测开展学习与实践，探索精密检测方法、声学信号特征分析以及相关的仪器与软件工程实现。',
      'gh.kicker': 'GitHub 动态概览',
      'gh.live': 'LIVE API',
      'gh.repos': '公开仓库',
      'gh.followers': '关注者',
      'gh.following': '正在关注',
      'gh.domainLabel': 'PAGES',
      'gh.updatedLabel': 'LATEST PUSH',
      'gh.visit': '前往主页',
      'projects.title': '公开项目与仓库',
      'projects.all': '查看全部仓库',
      'projects.subtitle': '项目列表自动同步自 GitHub 公开仓库；每当有新的开源项目发布，这里也会同步展示。',
      'sites.title': '关联站点与服务',
      'sites.subtitle': '这里汇总了我搭建与维护的个人站点与基础设施入口，点击卡片可直接访问。',
      'sites.visualHead': 'INFRASTRUCTURE // PROBE',
      'sites.visualStatus': 'MONITORING',
      'sites.node1': 'CLUSTER GATEWAY',
      'sites.node2': 'TELEMETRY PROBE',
      'sites.node3': 'NODE STATUS',
      'connect.title': '欢迎交流与合作',
      'connect.desc': '如果你对超声无损检测、仪器专业学习或我在 GitHub 上的公开项目感兴趣，欢迎直接通过邮件或 GitHub 与我联系。',
      'connect.email': '发送邮件',
      'connect.github': '访问 GitHub 主页',
      'connect.copyEmail': '复制邮箱',
      'connect.copiedEmail': '已复制 ✓',
      'footer.school': '哈尔滨工业大学 · 超声无损检测',
      'footer.top': '回到顶部',
      siteRepoDesc: '本个人学术与工程主页源代码，支持浅色 / 深色主题切换、中英双语展示，并自动同步 GitHub 公开仓库。',
      siteRepoBadge: 'ONLINE',
      siteRepoLink: '查看仓库 ↗',
      upcomingTitle: '更多公开项目整理中',
      upcomingBadge: 'UPCOMING',
      upcomingDesc: '后续超声无损检测实验工具、仪器专业相关代码与开源仓库公开到 GitHub 后，会自动同步展示在这里。',
      upcomingMeta: '自动同步自 @yonghannnn',
      upcomingLink: '关注 GitHub ↗',
      noRepoDesc: '公开托管于 GitHub 的开源仓库，点击查看完整代码与说明。',
      updatedPrefix: '更新于 ',
      'aria.nav': '主导航',
      'aria.lang': '切换语言',
      'aria.theme': '切换明暗主题',
      'aria.portrait': 'Yonghan Li 头像',
      'aria.tags': '关键词'
    },
    en: {
      pageTitle: 'Yonghan Li · Homepage',
      'nav.about': 'About',
      'nav.research': 'Research',
      'nav.projects': 'Projects',
      'nav.sites': 'Sites',
      'nav.connect': 'Connect',
      'hero.badge': 'Harbin Institute of Technology · Instrumentation · Ultrasonic NDT',
      'hero.greeting': "Hi, I'm",
      'hero.lead': 'A B.S.–M.S. student in Instrumentation at Harbin Institute of Technology (expected 2029), focusing on Ultrasonic Nondestructive Testing (NDT). This space documents my learning, engineering work, and public code.',
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaEmail': 'Email Me',
      'hero.ctaGithub': 'GitHub',
      'hero.metaSchool': 'Harbin Institute of Technology',
      'hero.metaResearch': 'Ultrasonic NDT',
      'hero.metaGrad': 'Expected 2029',
      'card.role': 'Instrumentation · B.S.–M.S. Student',
      'card.labelInst': 'INSTITUTION',
      'card.valInst': 'Harbin Institute of Technology',
      'card.labelProgram': 'PROGRAM',
      'card.valProgram': 'Instrumentation (B.S.–M.S.)',
      'card.labelResearch': 'RESEARCH',
      'card.valResearch': 'Ultrasonic NDT',
      'card.labelGrad': 'EXPECTED',
      'card.valGrad': '2029',
      'overview.title': 'About, Education & Research',
      'about.kicker': 'About Me',
      'about.heading': 'Focused on Ultrasonic NDT, instrumentation & code',
      'about.body': "Hello! I'm Yonghan Li, pursuing a combined B.S.–M.S. degree in Instrumentation at Harbin Institute of Technology (expected 2029), with a research focus on Ultrasonic Nondestructive Testing (NDT). This homepage archives my study notes, engineering work, and open-source repositories.",
      'about.tag0': 'Ultrasonic NDT',
      'about.tag1': 'HIT',
      'about.tag2': 'Instrumentation (B.S.–M.S.)',
      'about.tag3': 'Class of 2029',
      'edu.kicker': 'Education',
      'edu.school': 'Harbin Institute of Technology',
      'edu.degree': 'Instrumentation · B.S.–M.S. Program',
      'edu.status': 'In Progress',
      'edu.year': 'Expected 2029',
      'edu.stage1': 'Core Studies & Engineering Practice',
      'edu.stage2': '2029',
      'research.kicker': 'Research Focus',
      'research.title': 'Ultrasonic Nondestructive Testing',
      'research.subtitle': 'Precision Instrumentation · Acoustic Evaluation',
      'research.desc': 'Studying ultrasonic inspection methodologies, acoustic signal analysis, and precision instrumentation & software implementation for nondestructive evaluation.',
      'gh.kicker': 'GitHub Snapshot',
      'gh.live': 'LIVE API',
      'gh.repos': 'Public Repos',
      'gh.followers': 'Followers',
      'gh.following': 'Following',
      'gh.domainLabel': 'PAGES',
      'gh.updatedLabel': 'LATEST PUSH',
      'gh.visit': 'View Profile',
      'projects.title': 'Projects & Repositories',
      'projects.all': 'All Repositories',
      'projects.subtitle': 'Synced automatically from my public GitHub repositories—new open-source projects will appear here as they are published.',
      'sites.title': 'Sites & Services',
      'sites.subtitle': 'Personal web services and self-hosted infrastructure portals maintained by me.',
      'sites.visualHead': 'INFRASTRUCTURE // PROBE',
      'sites.visualStatus': 'MONITORING',
      'sites.node1': 'CLUSTER GATEWAY',
      'sites.node2': 'TELEMETRY PROBE',
      'sites.node3': 'NODE STATUS',
      'connect.title': "Let's Connect",
      'connect.desc': 'Interested in Ultrasonic NDT, instrumentation engineering, or what I build on GitHub? Feel free to reach out via email or visit my GitHub profile.',
      'connect.email': 'Send Email',
      'connect.github': 'Visit GitHub Profile',
      'connect.copyEmail': 'Copy Email',
      'connect.copiedEmail': 'Copied ✓',
      'footer.school': 'Harbin Institute of Technology · Ultrasonic NDT',
      'footer.top': 'Back to top',
      siteRepoDesc: 'Source code for this personal academic & engineering homepage, featuring light/dark themes, bilingual support, and live GitHub sync.',
      siteRepoBadge: 'ONLINE',
      siteRepoLink: 'View Repo ↗',
      upcomingTitle: 'More Projects in Progress',
      upcomingBadge: 'UPCOMING',
      upcomingDesc: 'Upcoming Ultrasonic NDT experiments, instrumentation tools, and open-source repositories published on GitHub will automatically appear here.',
      upcomingMeta: 'Auto-synced from @yonghannnn',
      upcomingLink: 'Follow on GitHub ↗',
      noRepoDesc: 'Public repository hosted on GitHub. Open to view source code and documentation.',
      updatedPrefix: 'Updated ',
      'aria.nav': 'Primary navigation',
      'aria.lang': 'Switch language',
      'aria.theme': 'Toggle color theme',
      'aria.portrait': 'Portrait of Yonghan Li',
      'aria.tags': 'Highlights'
    }
  };

  const LANG_COLORS = {
    HTML: '#e34c26',
    CSS: '#563d7c',
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    'C++': '#f34b7d',
    C: '#555555',
    MATLAB: '#e16737',
    Rust: '#dea584',
    Go: '#00ADD8',
    Shell: '#89e051'
  };

  let currentLang = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
  let cachedRepos = null;
  let latestPushIso = '';

  function updateLatestPushDisplay() {
    const updatedEl = document.getElementById('stat-updated');
    if (updatedEl && latestPushIso) {
      updatedEl.textContent = formatDate(latestPushIso) || '—';
    }
  }

  function t(key) {
    return I18N[currentLang][key] || I18N.zh[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-lang', currentLang);
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && I18N[currentLang][key]) {
        el.setAttribute('aria-label', I18N[currentLang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key && I18N[currentLang][key]) {
        el.setAttribute('alt', I18N[currentLang][key]);
      }
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = currentLang === 'zh' ? 'EN' : '中文';

    try {
      localStorage.setItem('yh-lang', currentLang);
    } catch (_) {}

    renderProjects(cachedRepos);
    renderSites();
    updateLatestPushDisplay();
  }

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#080d17' : '#f6f8fb');
    try {
      localStorage.setItem('yh-theme', next);
    } catch (_) {}
  }

  function formatDate(isoStr) {
    if (!isoStr) return '';
    const date = new Date(isoStr);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function createSvgIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (type === 'spark') {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z');
      svg.appendChild(p);
    } else if (type === 'server') {
      const r1 = document.createElementNS(svgNS, 'rect');
      r1.setAttribute('x', '3');
      r1.setAttribute('y', '4');
      r1.setAttribute('width', '18');
      r1.setAttribute('height', '6');
      r1.setAttribute('rx', '1.8');
      const r2 = document.createElementNS(svgNS, 'rect');
      r2.setAttribute('x', '3');
      r2.setAttribute('y', '14');
      r2.setAttribute('width', '18');
      r2.setAttribute('height', '6');
      r2.setAttribute('rx', '1.8');
      const c1 = document.createElementNS(svgNS, 'circle');
      c1.setAttribute('cx', '7');
      c1.setAttribute('cy', '7');
      c1.setAttribute('r', '0.8');
      c1.setAttribute('fill', 'currentColor');
      const c2 = document.createElementNS(svgNS, 'circle');
      c2.setAttribute('cx', '7');
      c2.setAttribute('cy', '17');
      c2.setAttribute('r', '0.8');
      c2.setAttribute('fill', 'currentColor');
      svg.append(r1, r2, c1, c2);
    } else if (type === 'globe') {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '12');
      c.setAttribute('cy', '12');
      c.setAttribute('r', '9');
      const p1 = document.createElementNS(svgNS, 'path');
      p1.setAttribute('d', 'M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18');
      svg.append(c, p1);
    } else {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z');
      svg.appendChild(p);
    }
    return svg;
  }

  function buildProjectCard({ title, href, description, language, badge, badgeLive, stars, updatedAt, footerLeft, footerLinkText, iconType, upcoming }) {
    const li = document.createElement('li');
    li.className = `project-card spotlight-card${upcoming ? ' is-upcoming' : ''}`;

    const top = document.createElement('div');
    top.className = 'project-top';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'project-folder';
    iconWrap.appendChild(createSvgIcon(iconType || 'folder'));
    top.appendChild(iconWrap);

    if (badge) {
      const badges = document.createElement('div');
      badges.className = 'project-badges';
      const pill = document.createElement('span');
      pill.className = `project-pill${badgeLive ? ' is-live' : ''}`;
      pill.textContent = badge;
      badges.appendChild(pill);
      top.appendChild(badges);
    }

    const h3 = document.createElement('h3');
    h3.className = 'project-title';
    if (href) {
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = title;
      h3.appendChild(a);
    } else {
      h3.textContent = title;
    }

    const p = document.createElement('p');
    p.className = 'project-desc';
    p.textContent = description;

    const meta = document.createElement('div');
    meta.className = 'project-meta';

    const metaLeft = document.createElement('div');
    metaLeft.className = 'project-meta-left';

    if (language) {
      const langWrap = document.createElement('span');
      langWrap.className = 'lang-dot-wrap';
      const dot = document.createElement('span');
      dot.className = 'lang-dot';
      dot.style.backgroundColor = LANG_COLORS[language] || 'var(--accent)';
      const label = document.createElement('span');
      label.textContent = language;
      langWrap.append(dot, label);
      metaLeft.appendChild(langWrap);
    }

    if (typeof stars === 'number' && stars > 0) {
      const starWrap = document.createElement('span');
      starWrap.className = 'star-wrap mono';
      starWrap.textContent = `★ ${stars}`;
      metaLeft.appendChild(starWrap);
    }

    if (updatedAt) {
      const dateSpan = document.createElement('span');
      dateSpan.textContent = `${t('updatedPrefix')}${formatDate(updatedAt)}`;
      metaLeft.appendChild(dateSpan);
    } else if (footerLeft) {
      const leftSpan = document.createElement('span');
      leftSpan.textContent = footerLeft;
      metaLeft.appendChild(leftSpan);
    }

    meta.appendChild(metaLeft);

    if (href && footerLinkText) {
      const arrow = document.createElement('a');
      arrow.className = 'project-link-arrow';
      arrow.href = href;
      arrow.target = '_blank';
      arrow.rel = 'noopener noreferrer';
      arrow.textContent = footerLinkText;
      meta.appendChild(arrow);
    }

    li.append(top, h3, p, meta);
    attachSpotlight(li);
    return li;
  }

  function renderProjects(repos) {
    const grid = document.getElementById('project-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = Array.isArray(repos) ? repos : [];
    const featured = list
      .filter((r) => !r.private && !r.fork && !r.archived && r.name.toLowerCase() !== `${OWNER}.github.io` && r.name.toLowerCase() !== OWNER)
      .slice(0, 6);

    const siteRepo = list.find((r) => r.name && r.name.toLowerCase() === `${OWNER}.github.io`);

    if (featured.length > 0) {
      featured.forEach((repo) => {
        grid.appendChild(
          buildProjectCard({
            title: repo.name,
            href: repo.html_url || `https://github.com/${OWNER}/${encodeURIComponent(repo.name)}`,
            description: repo.description || t('noRepoDesc'),
            language: repo.language,
            badge: repo.language ? repo.language.toUpperCase() : 'PUBLIC',
            stars: repo.stargazers_count,
            updatedAt: repo.pushed_at || repo.updated_at,
            footerLinkText: t('siteRepoLink'),
            iconType: 'folder'
          })
        );
      });
    } else {
      grid.appendChild(
        buildProjectCard({
          title: 'yonghannnn.github.io',
          href: siteRepo?.html_url || `https://github.com/${OWNER}/${OWNER}.github.io`,
          description: t('siteRepoDesc'),
          language: siteRepo?.language || 'HTML',
          badge: t('siteRepoBadge'),
          badgeLive: true,
          stars: siteRepo?.stargazers_count || 0,
          updatedAt: siteRepo?.pushed_at || siteRepo?.updated_at,
          footerLeft: siteRepo ? '' : 'HTML · CSS · JS',
          footerLinkText: t('siteRepoLink'),
          iconType: 'globe'
        })
      );

      grid.appendChild(
        buildProjectCard({
          title: t('upcomingTitle'),
          href: `https://github.com/${OWNER}?tab=repositories`,
          description: t('upcomingDesc'),
          badge: t('upcomingBadge'),
          footerLeft: t('upcomingMeta'),
          footerLinkText: t('upcomingLink'),
          iconType: 'spark',
          upcoming: true
        })
      );
    }
  }

  function renderSites() {
    const grid = document.getElementById('sites-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const isSingle = LINKED_SITES.length === 1;
    grid.classList.toggle('is-single', isSingle);

    LINKED_SITES.forEach((site) => {
      const copy = site[currentLang] || site.zh;
      const li = document.createElement('li');
      li.className = 'site-card spotlight-card';

      const main = document.createElement('div');
      main.className = 'site-card-main';

      const top = document.createElement('div');
      top.className = 'site-card-top';

      const idWrap = document.createElement('div');
      idWrap.className = 'site-card-id';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'site-icon';
      iconWrap.appendChild(createSvgIcon(site.icon || 'globe'));

      const titleGroup = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.className = 'site-title';
      const titleLink = document.createElement('a');
      titleLink.href = site.url;
      titleLink.target = '_blank';
      titleLink.rel = 'noopener noreferrer';
      titleLink.textContent = copy.title;
      h3.appendChild(titleLink);

      const domain = document.createElement('div');
      domain.className = 'site-domain mono';
      domain.textContent = site.domain;

      titleGroup.append(h3, domain);
      idWrap.append(iconWrap, titleGroup);
      top.appendChild(idWrap);

      if (site.badge) {
        const pill = document.createElement('span');
        pill.className = `project-pill${site.live ? ' is-live' : ''}`;
        pill.textContent = site.badge;
        top.appendChild(pill);
      }

      const desc = document.createElement('p');
      desc.className = 'site-desc';
      desc.textContent = copy.description;

      const foot = document.createElement('div');
      foot.className = 'site-card-foot';

      if (isSingle) {
        const cta = document.createElement('a');
        cta.className = 'btn btn-primary';
        cta.href = site.url;
        cta.target = '_blank';
        cta.rel = 'noopener noreferrer';
        cta.textContent = `${copy.cta} ↗`;
        foot.appendChild(cta);
      } else {
        const domainFoot = document.createElement('span');
        domainFoot.className = 'mono';
        domainFoot.style.fontSize = '0.8rem';
        domainFoot.style.color = 'var(--ink-muted)';
        domainFoot.textContent = site.domain;

        const arrow = document.createElement('a');
        arrow.className = 'project-link-arrow';
        arrow.href = site.url;
        arrow.target = '_blank';
        arrow.rel = 'noopener noreferrer';
        arrow.textContent = `${copy.cta} ↗`;
        foot.append(domainFoot, arrow);
      }

      main.append(top, desc, foot);
      li.appendChild(main);

      if (isSingle) {
        const visual = document.createElement('div');
        visual.className = 'site-visual';
        visual.setAttribute('aria-hidden', 'true');

        const vHead = document.createElement('div');
        vHead.className = 'site-visual-head mono';
        const vTitle = document.createElement('span');
        vTitle.textContent = t('sites.visualHead');
        const vStatus = document.createElement('span');
        vStatus.style.color = 'var(--emerald)';
        vStatus.textContent = t('sites.visualStatus');
        vHead.append(vTitle, vStatus);

        const nodes = document.createElement('div');
        nodes.className = 'cluster-nodes';
        [
          { label: t('sites.node1'), width: '78%' },
          { label: t('sites.node2'), width: '64%' },
          { label: t('sites.node3'), width: '88%' }
        ].forEach(({ label, width }) => {
          const row = document.createElement('div');
          row.className = 'cluster-node mono';
          const left = document.createElement('span');
          left.className = 'cluster-node-left';
          const led = document.createElement('span');
          led.className = 'cluster-led';
          const text = document.createElement('span');
          text.textContent = label;
          left.append(led, text);

          const bar = document.createElement('span');
          bar.className = 'cluster-bar';
          const fill = document.createElement('span');
          fill.style.width = width;
          bar.appendChild(fill);

          row.append(left, bar);
          nodes.appendChild(row);
        });

        visual.append(vHead, nodes);
        li.appendChild(visual);
      }

      attachSpotlight(li);
      grid.appendChild(li);
    });
  }

  function attachSpotlight(el) {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }

  function initPortrait() {
    const portrait = document.getElementById('portrait');
    const fallback = document.getElementById('avatar-fallback');
    if (!portrait) return;

    const sources = [
      `https://github.com/${OWNER}.png?size=400`,
      'https://avatars.githubusercontent.com/u/146714841?v=4'
    ];
    let idx = 0;

    portrait.addEventListener('load', () => {
      portrait.hidden = false;
      if (fallback) fallback.hidden = true;
    });

    portrait.addEventListener('error', () => {
      idx += 1;
      if (idx < sources.length) {
        portrait.src = sources[idx];
      }
    });

    portrait.src = sources[0];
  }

  async function syncGitHubData() {
    const statusEl = document.getElementById('gh-sync-status');
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${OWNER}`, { credentials: 'omit', signal: AbortSignal.timeout(7000) }),
        fetch(`https://api.github.com/users/${OWNER}/repos?type=owner&sort=pushed&per_page=100`, { credentials: 'omit', signal: AbortSignal.timeout(7000) })
      ]);

      if (profileRes.ok) {
        const profile = await profileRes.json();
        const setNum = (id, value) => {
          const el = document.getElementById(id);
          if (el && typeof value === 'number') el.textContent = String(value);
        };
        setNum('stat-repos', profile.public_repos);
        setNum('stat-followers', profile.followers);
        setNum('stat-following', profile.following);
      }

      if (reposRes.ok) {
        cachedRepos = await reposRes.json();
        if (Array.isArray(cachedRepos) && cachedRepos.length > 0) {
          latestPushIso = cachedRepos[0].pushed_at || cachedRepos[0].updated_at || '';
          updateLatestPushDisplay();
        }
        renderProjects(cachedRepos);
      }
    } catch (_) {
      if (statusEl) statusEl.textContent = 'CACHED';
    }
  }

  function initScrollEffects() {
    const progress = document.getElementById('scroll-progress');
    const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const targets = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        const el = href ? document.querySelector(href) : null;
        return el ? { href, el } : null;
      })
      .filter(Boolean);

    const revealInView = () => {
      const thresholdY = window.innerHeight * 0.96;
      reveals.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add('is-visible');
        }
      });
    };

    const updateActiveNav = () => {
      if (window.scrollY < 160) {
        navLinks.forEach((link) => link.classList.remove('is-active'));
        return;
      }

      const probeY = window.innerHeight * 0.34;
      let activeHref = '';
      for (const { href, el } of targets) {
        if (el.getBoundingClientRect().top <= probeY) {
          activeHref = href;
        }
      }

      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (atBottom && targets.length > 0) {
        activeHref = targets[targets.length - 1].href;
      }

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
      });
    };

    const onScrollOrResize = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (progress) progress.style.transform = `scaleX(${ratio})`;
      revealInView();
      updateActiveNav();
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    onScrollOrResize();

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  function initControls() {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
      });
    }

    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailLabel = document.getElementById('copy-email-label');
    if (copyEmailBtn && copyEmailLabel) {
      copyEmailBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
        } catch (_) {
          const input = document.createElement('input');
          input.value = CONTACT_EMAIL;
          document.body.appendChild(input);
          input.select();
          document.execCommand('copy');
          input.remove();
        }
        copyEmailLabel.textContent = t('connect.copiedEmail');
        window.setTimeout(() => {
          copyEmailLabel.textContent = t('connect.copyEmail');
        }, 2000);
      });
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    document.querySelectorAll('.spotlight-card').forEach(attachSpotlight);
  }

  // Boot
  initControls();
  applyLanguage(currentLang);
  initPortrait();
  initScrollEffects();
  syncGitHubData();
})();
