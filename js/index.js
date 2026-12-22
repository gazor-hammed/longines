const phone = window.matchMedia('(max-width: 767px)');

/* Phone menu */
const header = document.querySelector('.sectionA-1');
const menu = document.querySelector('.sectionA-1B');
const toggle = document.querySelector('.menu-toggle');

function setMenu(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.textContent = open ? '\u2715' : '\u2630';
}

toggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        setMenu(false);
        toggle.focus();
    }
});

/* Collapsible footer sections */
const sections = [...document.querySelectorAll('.sectionI .con')].map((section) => {
    const heading = section.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'con-toggle';
    button.textContent = heading.textContent;
    heading.replaceChildren(button);

    button.addEventListener('click', () => {
        const open = section.classList.toggle('open');
        button.setAttribute('aria-expanded', open);
    });
    return { section, button };
});

/* Reset when the screen size changes */
function update() {
    setMenu(false);
    sections.forEach(({ section, button }) => {
        section.classList.remove('open');
        button.disabled = !phone.matches;
        if (phone.matches) button.setAttribute('aria-expanded', 'false');
        else button.removeAttribute('aria-expanded');
    });
}

phone.addEventListener('change', update);
update();

document.documentElement.classList.add('js');