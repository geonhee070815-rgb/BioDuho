/* ============================================
   Simple SPA Router for BioduHo Website
   ============================================ */

class Router {
    constructor() {
        this.routes = {};
        this.currentPage = null;

        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    handleRoute() {
        const hash = window.location.hash || '#/';
        const path = hash.replace('#', '') || '/';

        const app = document.getElementById('app');

        // Page exit animation
        if (app.innerHTML) {
            app.classList.add('page-transition-exit');
            setTimeout(() => {
                this.renderPage(path, app);
            }, 200);
        } else {
            this.renderPage(path, app);
        }
    }

    renderPage(path, app) {
        const handler = this.routes[path] || this.routes['/'];

        if (handler) {
            app.classList.remove('page-transition-exit');
            app.innerHTML = handler();
            app.classList.add('page-transition-enter');

            // Scroll to top on page change
            window.scrollTo({ top: 0, behavior: 'instant' });

            // Update active nav link
            this.updateActiveNav(path);

            // Re-initialize animations and icons
            setTimeout(() => {
                this.initScrollAnimations();
                if (window.lucide) {
                    window.lucide.createIcons();
                }
                app.classList.remove('page-transition-enter');
            }, 50);

            this.currentPage = path;
        }
    }

    updateActiveNav(path) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const href = link.getAttribute('href').replace('#', '');
            if (href === path) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    initScrollAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        elements.forEach(el => observer.observe(el));
    }
}

// Export router instance
const router = new Router();
