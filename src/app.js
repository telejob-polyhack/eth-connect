import React from 'react';
import { projects, otherProjects, team, alumni, original, join } from './content.js';
import { imported, importedNav, importedFooter } from './imported-content.js';

const h = React.createElement;
const A = (href, label, className = '') => h('a', { href, className }, label);
const asset = (name) => `/assets/${name}.svg`;
const logo = () => h('img', {
  className: 'wordmark', src: asset('wordmark-color'), alt: 'ETH Connect',
  width: 245, height: 28
});

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: ['M4 12h15', 'm13 6 6 6-6 6'],
    external: ['M7 17 17 7', 'M7 7h10v10'],
    play: ['m9 5 12 7-12 7z'],
    menu: ['M3 8h18', 'M3 16h18'],
    close: ['m5 5 14 14', 'm19 5-14 14']
  }[name] || [];
  return h('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round',
    strokeLinejoin: 'round', 'aria-hidden': true
  }, paths.map((d, i) => h('path', { d, key: i })));
}
const button = (href, label) => h('a', { href, className: 'btn' }, label, h(Icon, { name: 'arrow', size: 17 }));
const link = (href, label, icon = 'arrow') => h('a', { href, className: 'text-link' }, label, h(Icon, { name: icon, size: 17 }));
const sectionHead = (title, desc, tag = 'h2') => h('div', { className: 'section-head' },
  h(tag, null, title), desc && h('p', null, desc));

function JoinBlock() {
  return h('section', { className: 'wrap join-block', id: 'join' },
    h('div', { className: 'join-inner' },
      h('div', null, h('h2', null, 'Join our network'),
        h('p', null, 'Develop your entrepreneurial skills through volunteering, collaborate on meaningful projects, and become part of a supportive team.')),
      button(join, 'Join us')));
}

function ProjectRow({ p }) {
  return h('article', { className: 'project-row' },
    h('div', { className: 'project-name' },
      h('h3', null, A('/projects/#' + p.icon, p.name)),
      h('span', { className: 'project-type' }, p.type)),
    h('p', null, p.summary),
    h('a', { className: 'project-link', href: '/projects/#' + p.icon, 'aria-label': 'Explore ' + p.name },
      h(Icon, { name: 'arrow', size: 22 })));
}

function Home() {
  return h(React.Fragment, null,
    h('section', { className: 'wrap hero' },
      h('div', { className: 'hero-copy' },
        h('p', { className: 'hero-kicker' }, 'ETH Zurich · Career community'),
        h('h1', null, 'Fly above the rest to career success.'),
        h('p', { className: 'lead' }, 'ETH Connect connects ETH Zurich students and future employers as a nonprofit organization. Volunteer with the team to develop skills across leadership, project management, communications, finance, and web design.'),
        h('div', { className: 'actions' }, button('#join', 'Join us'), link('/about-us/', 'Learn more'))),
      h('div', { className: 'hero-art', 'aria-hidden': true },
        h('img', { src: asset('symbol-color'), alt: '', width: 2000, height: 2000 }))),
    h('section', { className: 'wrap discovery', id: 'get-to-know', 'aria-label': 'About ETH and ETH Get Hired' },
      h('article', null,
        h('h2', null, 'Get to know ETH'),
        h('p', null, 'ETH Zurich is internationally recognized for education and research in science, technology, engineering, and mathematics.'),
        h('p', null, 'Through ETH Connect projects, members can build practical experience, shape their own career paths, and put ideas into action in a collaborative environment.'),
        link('/about-us/', 'We are ETH Connect')),
      h('article', null,
        h('h2', null, 'Find your dream job'),
        h('p', null, 'Explore hundreds of opportunities in industry and academia on the ETH job platform, and discover prospective employers.'),
        h('div', { className: 'discovery-links' },
          link('https://eth-gethired.ch/', 'Visit ETH Get Hired', 'external'),
          link(original + '/#', 'Promotional video', 'play')))),
    h('section', { className: 'wrap project-section', id: 'projects' },
      h('div', { className: 'heading-row' }, h('h2', null, 'Our projects'), link('/projects/', 'All projects')),
      h('div', { className: 'project-rows' }, projects.map(p => h(ProjectRow, { p, key: p.name })))),
    h(JoinBlock));
}

function Projects() {
  return h(React.Fragment, null,
    h('section', { className: 'wrap page-hero' },
      sectionHead('Our projects', 'ETH Connect helps ETH community members pursue their career goals through student-led initiatives. Bring your ideas, develop new skills, and help make a difference.', 'h1')),
    h('section', { className: 'wrap project-list', 'aria-label': 'Featured projects' },
      [projects[0], projects[2], projects[1], projects[3]].map(p =>
        h('article', { className: 'detail-row', key: p.name, id: p.icon },
          h('div', null, h('h2', null, p.name), h('span', { className: 'project-type' }, p.type)),
          h('div', null, h('p', null, p.details), link(p.href || original + '/projects/', 'Visit project', 'external'))))),
    h('section', { className: 'wrap other' },
      sectionHead('Other projects'),
      h('div', { className: 'other-grid' },
        otherProjects.map(([name, desc]) => h('article', { className: 'other-project', key: name },
          h('h3', null, name), h('p', null, desc), link(original + '/projects/', 'Learn more', 'external'))))),
    h(JoinBlock));
}

// Portraits are optional; initials are shown if no image is supplied or the image fails.
function TeamAvatar({ name, photo, vacancy = false }) {
  const [failedPhoto, setFailedPhoto] = React.useState(null);
  const initials = vacancy ? '+' : name.trim().split(/\s+/).filter(Boolean)
    .map(part => Array.from(part)[0].toLocaleUpperCase()).join('');
  const showPhoto = photo && photo !== failedPhoto;
  return h('div', { className: 'team-avatar' + (vacancy ? ' avatar-vacancy' : ''), 'aria-hidden': true },
    h('span', { className: 'avatar-initials' }, initials),
    showPhoto && h('img', {
      className: 'team-photo', src: photo, alt: '', loading: 'lazy',
      width: 96, height: 96, onError: () => setFailedPhoto(photo)
    }));
}

function About() {
  return h(React.Fragment, null,
    h('section', { className: 'wrap page-hero' },
      sectionHead('We are ETH Connect!', 'ETH Connect is an entrepreneurship-focused nonprofit within AVETH, helping ETH students and staff find careers in industry, research, or entrepreneurship while developing skills as a team.', 'h1')),
    h('section', { className: 'wrap missions', 'aria-label': 'Our missions' },
      [
        ['Our internal mission', 'We grow together.', 'Help members develop career skills, share ideas, and learn in a friendly environment.'],
        ['Our external mission', 'Find your perfect fit.', 'Connect ETH students and staff to career opportunities and support a community where individuals can grow together.']
      ].map(([label, title, desc]) => h('article', { className: 'mission', key: label },
        h('p', { className: 'project-type' }, label), h('h2', null, title), h('p', null, desc)))),
    h('section', { className: 'wrap history' }, h('h2', null, 'Our history'), link(original + '/about-us/', 'See our history', 'external')),
    h('section', { className: 'wrap team' },
      sectionHead('Our team'),
      h('div', { className: 'team-grid' },
        team.map(([name, role, photo]) => h('article', { className: 'person', key: name },
          h(TeamAvatar, { name, photo }), h('h3', null, name), h('p', null, role))),
        h('article', { className: 'person open-position' },
          h(TeamAvatar, { name: 'Open position', vacancy: true }),
          h('h3', null, 'Open position'), link(join, 'Join our team')))),
    h('section', { className: 'wrap alumni' },
      sectionHead('Alumni'),
      h('ul', { className: 'alumni-grid' }, alumni.map(name => h('li', { key: name }, name)))),
    h(JoinBlock));
}

function ImportedPage({ page }) {
  return h('main', { className: 'migrated', dangerouslySetInnerHTML: { __html: page.html } });
}

const pathNow = () => location.pathname.replace(/\/+$/, '') || '/';
const normalize = (path) => path.replace(/\/+$/, '') || '/';

export class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { menu: false };
  }
  render() {
    const path = pathNow();
    const page = imported[path];
    const defaultNav = [
      { label: 'Home', href: '/' },
      { label: 'About us', href: '/about-us/' },
      { label: 'Projects', href: '/projects/' }
    ];
    const nav = importedNav.length ? importedNav : defaultNav;
    const joinHref = page && imported['/join-us'] ? '/join-us/' : join;
    return h(React.Fragment, null,
      h('a', { className: 'skip', href: '#content' }, 'Skip to content'),
      h('header', { className: 'header' },
        h('div', { className: 'wrap header-inner' },
          h('a', { href: '/', className: 'brand', 'aria-label': 'ETH Connect home' }, logo()),
          h('button', {
            type: 'button', className: 'menu-toggle', 'aria-label': this.state.menu ? 'Close navigation' : 'Open navigation',
            'aria-expanded': this.state.menu, 'aria-controls': 'main-nav',
            onClick: () => this.setState({ menu: !this.state.menu }),
            onKeyDown: e => { if (e.key === 'Escape') this.setState({ menu: false }); }
          }, h(Icon, { name: this.state.menu ? 'close' : 'menu', size: 24 })),
          h('nav', { id: 'main-nav', className: this.state.menu ? 'nav open' : 'nav', 'aria-label': 'Main navigation',
            onKeyDown: e => { if (e.key === 'Escape') { this.setState({ menu: false }); document.querySelector('.menu-toggle')?.focus(); } }
          }, nav.map(n => h('a', { href: n.href, key: n.href, 'aria-current': normalize(n.href) === path ? 'page' : undefined }, n.label)),
          h('a', { href: joinHref, className: 'btn nav-join' }, 'Join us')))),
      h('div', { id: 'content', tabIndex: -1 },
        page ? h(ImportedPage, { page }) : h('main', null,
          path === '/about-us' ? h(About) : path === '/projects' ? h(Projects) : path === '/' ? h(Home) :
          h('section', { className: 'wrap page-hero' }, sectionHead('Page not found', null, 'h1'), button('/', 'Back to home')))),
      h('footer', { className: 'footer' },
        h('div', { className: 'wrap footer-grid' },
          h('div', { className: 'footer-brand' }, logo(), h('p', null, 'A career connection between the ETH Zurich community and employers.')),
          h('div', null, h('h3', null, 'Explore'), nav.map(n => h('a', { href: n.href, key: n.href }, n.label)), A(join, 'Join us')),
          h('div', null, h('h3', null, 'Contact us'),
            importedFooter ? h('div', { className: 'imported-footer', dangerouslySetInnerHTML: { __html: importedFooter } }) :
              h(React.Fragment, null, h('p', null, 'SOL B 6 · Sonneggstrasse 33', h('br'), '8092 Zürich'),
                A('tel:+41446324642', '+41 44 632 46 42'), A('tel:+41446321020', '+41 44 632 10 20'), A('mailto:info@telejob.ch', 'Email us')))),
        h('div', { className: 'wrap footer-bottom' }, h('span', null, 'ETH Connect'), link(original, 'Original website', 'external'))));
  }
}
