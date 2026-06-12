////////////////////////////////
//// Event Handlers

const handleActiveNavLink = (e) => {
	const clickedLink = e.target.closest('.nav__link-item');

	if (!clickedLink) return;

	const currentActiveLinkEl = document.querySelector('.nav__link-item--active');

	currentActiveLinkEl?.classList.remove('nav__link-item--active');
	clickedLink.classList.add('nav__link-item--active');
};

const toggleMobileNav = () => {
	const headerEl = document.querySelector('.header');
	headerEl.classList.toggle('mobile-nav--open');
};

////////////////////////////////
//// Event Listeners

const initActiveNavLinks = () => {
	const navListEl = document.querySelector('.nav__list');
	navListEl.addEventListener('click', handleActiveNavLink);
};

const initMobileNav = () => {
	const navBtn = document.querySelector('.header__mobile-nav-btn');
	navBtn.addEventListener('click', toggleMobileNav);
};

initActiveNavLinks();
initMobileNav();