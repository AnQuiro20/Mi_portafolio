/* =========================================================
   Andrés Quirós — Portfolio
   ========================================================= */
const EMAILJS = {
    publicKey: 'TlQcVJCASzY4OdLnY',
    serviceId: 'service_qn7fozh',
    templateId: 'template_hr3gb07',
};

const GITHUB_USER = 'AnQuiro20';
// Repos que no se muestran en la lista en vivo (perfil, este sitio, forks)
const GITHUB_HIDE = ['AnQuiro20', 'Mi_portafolio', 'BaseProyectos'];

// Avance de carrera: actualizar al aprobar cursos
const COURSES_COMPLETED = 42;
const COURSES_TOTAL = 45;

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initProgress();
    initCerts();
    initCopyEmail();
    initContactForm();
    initGitHub();
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
});

/* ---------- Nav ---------- */
function initNav() {
    const nav = $('#nav');
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    if (!nav) return;

    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setOpen = (open) => {
        menu.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    };
    toggle?.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    $$('.nav__link').forEach((l) => l.addEventListener('click', () => setOpen(false)));

    const links = $$('.nav__link[href^="#"]');
    const sections = links.map((l) => $(l.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${e.target.id}`));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
}

/* ---------- Academic progress ---------- */
function initProgress() {
    const pct = (COURSES_COMPLETED / COURSES_TOTAL) * 100;
    const box = $('#progress');
    const fill = $('#progress-fill');
    const value = $('#progress-value');
    if (!box) return;
    value.textContent = pct.toFixed(1);

    const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        fill.style.width = `${pct}%`;
        io.disconnect();
    }, { threshold: 0.4 });
    io.observe(box);
}

/* ---------- Certificates: toggle + lightbox ---------- */
function initCerts() {
    const toggle = $('#certs-toggle');
    const more = $('#certs-more');
    if (toggle && more) {
        toggle.addEventListener('click', () => {
            const open = more.hidden;
            more.hidden = !open;
            toggle.setAttribute('aria-expanded', String(open));
            toggle.querySelector('span').textContent = open ? 'Ver menos' : 'Ver las 12 restantes';
        });
    }

    const lb = $('#lightbox');
    const img = $('#lightbox-img');
    if (!lb) return;
    const close = () => { lb.hidden = true; img.src = ''; document.body.style.overflow = ''; };
    $$('.cert[data-img]').forEach((c) => {
        c.addEventListener('click', () => {
            img.src = encodeURI(c.dataset.img);
            img.alt = c.querySelector('span')?.textContent || 'Certificado';
            lb.hidden = false;
            document.body.style.overflow = 'hidden';
            $('#lightbox-close').focus();
        });
    });
    lb.addEventListener('click', (e) => { if (e.target !== img) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) close(); });
}

/* ---------- Copy email ---------- */
function initCopyEmail() {
    const btn = $('#copy-email');
    if (!btn) return;
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.email);
            toast('Correo copiado');
        } catch {
            window.location.href = `mailto:${btn.dataset.email}`;
        }
    });
}

function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('is-visible'), 2000);
}

/* ---------- Contact form (EmailJS) ---------- */
function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const status = $('#form-status');
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;

    if (window.emailjs) emailjs.init({ publicKey: EMAILJS.publicKey });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        status.className = 'form__status';
        status.textContent = '';

        let valid = true;
        $$('input, textarea', form).forEach((f) => {
            const ok = f.value.trim() !== '' && f.checkValidity();
            f.closest('.field').classList.toggle('is-invalid', !ok);
            if (!ok) valid = false;
        });
        if (!valid) {
            status.classList.add('err');
            status.textContent = 'Revisa los campos marcados.';
            return;
        }
        if (!window.emailjs) {
            status.classList.add('err');
            status.textContent = 'No se pudo cargar el servicio de correo. Escríbeme a quirosandres230@gmail.com';
            return;
        }

        const data = Object.fromEntries(new FormData(form));
        btn.disabled = true;
        btn.textContent = 'Enviando…';

        try {
            await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
                from_name: data.name.trim(),
                from_email: data.email.trim(),
                reply_to: data.email.trim(),
                message: data.message.trim(),
                to_name: 'Andrés',
            });
            form.reset();
            status.classList.add('ok');
            status.textContent = 'Mensaje enviado. Te responderé pronto.';
        } catch (err) {
            console.error(err);
            status.classList.add('err');
            status.textContent = 'Hubo un error al enviar. Escríbeme directo a quirosandres230@gmail.com';
        } finally {
            btn.disabled = false;
            btn.innerHTML = original;
        }
    });

    $$('input, textarea', form).forEach((f) =>
        f.addEventListener('input', () => f.closest('.field').classList.remove('is-invalid')));
}

/* ---------- GitHub live data ---------- */
const LANG_COLORS = {
    TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', 'C#': '#178600', Java: '#b07219',
    'C++': '#f34b7d', C: '#555555', HTML: '#e34c26', CSS: '#663399', 'Jupyter Notebook': '#DA5B0B',
};

async function initGitHub() {
    const list = $('#repos');
    if (!list) return;
    list.innerHTML = '<div class="repo repo--skeleton"></div>'.repeat(3);

    const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ago = (iso) => {
        const days = Math.round((Date.now() - new Date(iso)) / 864e5);
        if (days < 1) return 'actualizado hoy';
        if (days < 30) return `hace ${days} d`;
        const m = Math.round(days / 30);
        return m < 12 ? `hace ${m} mes${m > 1 ? 'es' : ''}` : `hace ${Math.round(m / 12)} año${m >= 24 ? 's' : ''}`;
    };

    try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`);
        if (!res.ok) throw new Error(res.status);
        const repos = await res.json();
        const picked = repos.filter((r) => !r.fork && !r.archived && !GITHUB_HIDE.includes(r.name)).slice(0, 6);
        if (!picked.length) throw new Error('sin repos');

        list.innerHTML = picked.map((r) => `
            <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
                <span class="repo__name">${esc(r.name)}</span>
                <span class="repo__desc">${esc(r.description || '')}</span>
                <span class="repo__meta">
                    ${r.language ? `<span class="repo__lang" style="--c:${LANG_COLORS[r.language] || '#999'}">${esc(r.language)}</span>` : ''}
                    ${r.stargazers_count ? `<span><i class="far fa-star"></i> ${r.stargazers_count}</span>` : ''}
                    <span>${ago(r.pushed_at)}</span>
                </span>
            </a>`).join('');
    } catch (err) {
        console.warn('GitHub API no disponible:', err);
        list.innerHTML = `
            <a class="repo" href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener">
                <span class="repo__name">Ver todos mis repositorios</span>
                <span class="repo__desc">Abre mi perfil de GitHub para ver el código y la actividad reciente.</span>
            </a>`;
    }
}
