(() => {
  'use strict';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createArrowLink(label, url, className) {
    const a = el('a', className);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(document.createTextNode(label + ' '));
    const arrow = el('span', '', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
    return a;
  }

  function renderTags(tags) {
    const wrap = el('div', 'tags');
    (tags || []).forEach((tag) => wrap.append(el('span', '', tag)));
    return wrap;
  }

  function renderProjects() {
    if (typeof PROJECTS === 'undefined' || !Array.isArray(PROJECTS)) return;
    const featuredHost = document.getElementById('projects-featured');
    const gridHost = document.getElementById('projects-grid');
    if (!featuredHost || !gridHost) return;

    const featured = PROJECTS.find((p) => p.featured);
    const others = PROJECTS.filter((p) => p !== featured);

    featuredHost.replaceChildren();
    if (featured) {
      const card = el('article', 'study-project');
      const info = el('div');
      info.append(
        el('p', 'eyebrow', featured.eyebrow),
        el('h3', '', featured.title),
        el('p', '', featured.description),
        renderTags(featured.tags)
      );
      const links = el('div', 'project-links');
      links.append(createArrowLink('View repository', featured.repoUrl, 'button'));
      if (featured.liveUrl && featured.liveUrl.trim()) {
        links.append(
          createArrowLink('Live demo', featured.liveUrl.trim(), 'button button-secondary')
        );
      }
      card.append(info, links);
      featuredHost.append(card);
    }

    gridHost.replaceChildren();
    others.forEach((p) => {
      const card = el('article', 'portfolio-project');
      card.append(
        el('p', 'eyebrow', p.eyebrow),
        el('h3', '', p.title),
        el('p', '', p.description),
        renderTags(p.tags)
      );
      const links = el('div', 'project-links');
      links.append(createArrowLink('View repository', p.repoUrl, 'text-link'));
      if (p.liveUrl && p.liveUrl.trim()) {
        links.append(createArrowLink('Live demo', p.liveUrl.trim(), 'text-link'));
      }
      card.append(links);
      gridHost.append(card);
    });
  }

  function renderSkills() {
    if (typeof SKILLS === 'undefined' || !Array.isArray(SKILLS)) return;
    const host = document.getElementById('skills-grid');
    if (!host) return;
    host.replaceChildren();
    SKILLS.forEach((group) => {
      const card = el('article');
      card.append(
        el('span', 'skill-index', group.index),
        el('h3', '', group.title),
        el('p', '', group.description),
        renderTags(group.tags)
      );
      host.append(card);
    });
  }

  function renderExperience() {
    if (typeof EXPERIENCE === 'undefined' || !Array.isArray(EXPERIENCE)) return;
    const host = document.getElementById('experience-list');
    if (!host) return;
    host.replaceChildren();
    EXPERIENCE.forEach((item) => {
      const entry = el('article', 'journey-entry');
      entry.append(
        el('p', 'eyebrow', item.period),
        el('h4', '', item.role),
        el('p', '', item.location)
      );
      if (Array.isArray(item.description) && item.description.length > 0) {
        const list = el('ul', 'journey-bullets');
        item.description.forEach((line) => {
          if (line && line.trim()) list.append(el('li', '', line));
        });
        if (list.childElementCount > 0) entry.append(list);
      }
      host.append(entry);
    });
  }

  function renderAchievements() {
    const section = document.getElementById('achievements-section');
    const host = document.getElementById('achievements-grid');
    if (!section || !host) return;
    if (typeof ACHIEVEMENTS === 'undefined' || !Array.isArray(ACHIEVEMENTS) || ACHIEVEMENTS.length === 0) {
      section.hidden = true;
      return;
    }
    host.replaceChildren();
    ACHIEVEMENTS.forEach((item) => {
      const card = el('article', 'achievement-card');
      if (item.category) card.append(el('p', 'eyebrow', item.category));
      if (item.title) card.append(el('h4', '', item.title));
      if (item.detail) card.append(el('p', '', item.detail));
      host.append(card);
    });
    section.hidden = false;
  }

  async function isFileAvailable(url) {
    try {
      const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      if (!res.ok) return false;
      const type = (res.headers.get('content-type') || '').toLowerCase();
      return !type.includes('text/html');
    } catch {
      return false;
    }
  }

  async function initResumeButtons() {
    const buttons = document.querySelectorAll('[data-resume-btn]');
    if (!buttons.length) return;
    buttons.forEach((btn) => {
      btn.hidden = true;
    });

    if (typeof RESUME_ENABLED === 'undefined' || !RESUME_ENABLED) return;
    const primaryPath = typeof RESUME_PATH === 'string' ? RESUME_PATH.trim() : '';
    const filename = typeof RESUME_FILENAME === 'string' && RESUME_FILENAME.trim()
      ? RESUME_FILENAME.trim()
      : 'resume.pdf';
    if (!primaryPath) return;

    let resolvedPath = '';
    if (await isFileAvailable(primaryPath)) {
      resolvedPath = primaryPath;
    } else if (primaryPath === '/resume.pdf' && (await isFileAvailable('/public/resume.pdf'))) {
      resolvedPath = '/public/resume.pdf';
    }

    if (!resolvedPath) return;

    buttons.forEach((btn) => {
      btn.href = resolvedPath;
      btn.setAttribute('download', filename);
      btn.hidden = false;
    });
  }

  renderProjects();
  renderSkills();
  renderExperience();
  renderAchievements();
  initResumeButtons();
})();
