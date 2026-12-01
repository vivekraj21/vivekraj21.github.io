/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
    navToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navMenu.classList.add('show-menu');
        }
    });
}

if (navClose && navMenu) {
    navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('show-menu');
    });
});

/*==================== ACCORDION SKILLS ====================*/
const skillsHeaders = document.querySelectorAll('.skills__header');

function toggleSkillGroup(header) {
    const parent = header.parentElement;
    const isClosed = parent.classList.contains('skills__close');

    parent.classList.toggle('skills__open', isClosed);
    parent.classList.toggle('skills__close', !isClosed);
    header.setAttribute('aria-expanded', String(isClosed));
}

skillsHeaders.forEach((header) => {
    header.addEventListener('click', () => toggleSkillGroup(header));
    header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleSkillGroup(header);
        }
    });
});

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

function activateTab(tab) {
    const target = document.querySelector(tab.dataset.target);
    if (!target) return;

    tabContents.forEach((content) => content.classList.remove('qualification__active'));
    target.classList.add('qualification__active');

    tabs.forEach((t) => t.classList.remove('qualification__active'));
    tab.classList.add('qualification__active');
}

tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activateTab(tab);
        }
    });
});

/*==================== PORTFOLIO SWIPER ====================*/
if (typeof Swiper !== 'undefined') {
    new Swiper('.portfolio__container', {
        loop: true,
        grabCursor: true,
        spaceBetween: 24,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        keyboard: {
            enabled: true,
        },
    });
}

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 70;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);

        if (!navLink) return;
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active-link');
        } else {
            navLink.classList.remove('active-link');
        }
    });
}

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    if (window.scrollY >= 80) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUpBtn = document.getElementById('scroll-up');
    if (!scrollUpBtn) return;
    if (window.scrollY >= 560) {
        scrollUpBtn.classList.add('show-scroll');
    } else {
        scrollUpBtn.classList.remove('show-scroll');
    }
}

window.addEventListener('scroll', () => {
    scrollActive();
    scrollHeader();
    scrollUp();
});

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'uil-sun';

const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? 'dark' : 'light');
const getCurrentIcon = () => (themeButton && themeButton.classList.contains(iconTheme) ? 'uil-sun' : 'uil-moon');

if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    if (themeButton) {
        themeButton.classList[selectedIcon === 'uil-sun' ? 'add' : 'remove'](iconTheme);
    }
}

function toggleTheme() {
    document.body.classList.toggle(darkTheme);
    if (themeButton) themeButton.classList.toggle(iconTheme);
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
}

if (themeButton) {
    themeButton.addEventListener('click', toggleTheme);
    themeButton.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTheme();
        }
    });
}

/*==================== CONTACT FORM ====================*/
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');

function renderContactActions(gmailUrl, mailtoUrl, copyText, openedTab) {
    if (!contactStatus) return;
    contactStatus.replaceChildren();

    const msg = document.createElement('span');
    msg.textContent = openedTab
        ? 'Gmail compose opened in a new tab. You can also: '
        : 'Choose how to send: ';

    const gmailLink = document.createElement('a');
    gmailLink.href = gmailUrl;
    gmailLink.target = '_blank';
    gmailLink.rel = 'noopener noreferrer';
    gmailLink.className = 'inline-link';
    gmailLink.textContent = 'Open in Gmail';

    const sep1 = document.createTextNode(' · ');

    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoUrl;
    mailtoLink.className = 'inline-link';
    mailtoLink.textContent = 'Open Mail App';

    const sep2 = document.createTextNode(' · ');

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'contact__copy-btn';
    copyBtn.textContent = 'Copy message';
    copyBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(copyText).then(() => {
                copyBtn.textContent = 'Copied!';
            });
        }
    });

    contactStatus.append(msg, gmailLink, sep1, mailtoLink, sep2, copyBtn);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !subject || !message) {
            if (contactStatus) contactStatus.textContent = 'Please fill in all fields.';
            return;
        }

        const formattedBody = `Hi Vivek,\n\n${message}\n\nFrom: ${name} (${email})`;
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=vivekrajrollno21@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;
        const mailtoUrl = `mailto:vivekrajrollno21@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;
        const copyText = `To: vivekrajrollno21@gmail.com\nSubject: ${subject}\n\n${formattedBody}`;

        const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        renderContactActions(gmailUrl, mailtoUrl, copyText, Boolean(popup));
    });
}
