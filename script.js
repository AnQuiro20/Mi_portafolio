/* =========================================================
   Andrés Quirós — Portfolio
   ========================================================= */
const EMAILJS = {
    publicKey: 'TlQcVJCASzY4OdLnY',
    serviceId: 'service_qn7fozh',
    templateId: 'template_hr3gb07',
};

const GITHUB_USER = 'AnQuiro20';
// Repos que no se muestran en la lista en vivo (forks, perfil, este mismo sitio)
const GITHUB_HIDE = ['AnQuiro20', 'Mi_portafolio', 'BaseProyectos'];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScrollProgress();
    initCursorGlow();
    initCardSpotlight();
    initRotator();
    initTerminal();
    initReveal();
    initCounters();
    initProgress();
    initFilters();
    initCerts();
    initCopyEmail();
    initContactForm();
    initTilt();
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

    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setOpen = (open) => {
        toggle.classList.toggle('is-open', open);
        menu.classList.toggle('is-open', open);
        nav.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };
    toggle?.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    $$('.nav__link').forEach((l) => l.addEventListener('click', () => setOpen(false)));

    // Resaltar la sección visible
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

/* ---------- Scroll progress ---------- */
function initScrollProgress() {
    const bar = $('.scroll-progress');
    if (!bar) return;
    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty('--p', max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}

/* ---------- Cursor glow ---------- */
function initCursorGlow() {
    const glow = $('.cursor-glow');
    if (!glow || prefersReducedMotion) return;
    window.addEventListener('pointermove', (e) => {
        glow.style.setProperty('--x', `${e.clientX}px`);
        glow.style.setProperty('--y', `${e.clientY}px`);
    }, { passive: true });
}

/* ---------- Card spotlight ---------- */
function initCardSpotlight() {
    $$('.card').forEach((card) => {
        if (card.dataset.spot) return;
        card.dataset.spot = '1';
        card.addEventListener('pointermove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - r.left}px`);
            card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });
}

/* ---------- Rotating role text ---------- */
function initRotator() {
    const el = $('#rotator');
    if (!el) return;
    const words = ['productos SaaS', 'apps con Next.js', 'flujos con agentes IA', 'pipelines de CI/CD', 'modelos de ML'];
    if (prefersReducedMotion) return;

    let w = 0, c = words[0].length, deleting = true;
    const tick = () => {
        const word = words[w];
        el.textContent = word.slice(0, c);
        let delay = deleting ? 45 : 85;
        if (deleting) {
            c--;
            if (c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; delay = 300; }
        } else {
            c++;
            if (c > words[w].length) { deleting = true; c = words[w].length; delay = 2200; }
        }
        setTimeout(tick, delay);
    };
    setTimeout(tick, 2600);
}

/* ---------- Terminal typing ---------- */
function initTerminal() {
    const term = $('#terminal');
    if (!term) return;
    const lines = [
        ['cmd', 'whoami'],
        ['out', '<span class="t-key">rol</span>: <span class="t-str">"Software Engineering Student"</span>'],
        ['out', '<span class="t-key">stack</span>: <span class="t-str">["Next.js", "TypeScript", "Firebase"]</span>'],
        ['out', '<span class="t-key">ai</span>: <span class="t-str">["Claude Code", "Agent Skills"]</span>'],
        ['out', '<span class="t-key">tec</span>: <span class="t-str">"2 cursos + práctica para graduarme"</span>'],
        ['cmd', 'status --internship'],
        ['out', '<span style="color:#34d399">✔ Abierto a oportunidades</span>'],
    ];
    const prompt = '<span class="t-prompt">❯</span> ';

    if (prefersReducedMotion) {
        term.innerHTML = lines.map(([t, s]) => (t === 'cmd' ? prompt + s : s)).join('\n');
        return;
    }

    let html = '';
    let i = 0;
    const next = () => {
        if (i >= lines.length) { term.innerHTML = html + prompt + '<span class="t-cursor"></span>'; return; }
        const [type, text] = lines[i++];
        if (type === 'out') {
            html += text + '\n';
            term.innerHTML = html;
            setTimeout(next, 260);
        } else {
            let k = 0;
            const typeChar = () => {
                term.innerHTML = html + prompt + text.slice(0, k) + '<span class="t-cursor"></span>';
                if (k++ < text.length) setTimeout(typeChar, 55);
                else { html += prompt + text + '\n'; setTimeout(next, 350); }
            };
            typeChar();
        }
    };
    setTimeout(next, 700);
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const siblings = $$('.reveal', entry.target.parentElement);
                const idx = Math.max(0, siblings.indexOf(entry.target));
                entry.target.style.transitionDelay = `${Math.min(idx, 6) * 70}ms`;
                entry.target.classList.add('is-visible');
                setTimeout(() => { entry.target.style.transitionDelay = ''; }, 1400);
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((e) => io.observe(e));
}

/* ---------- Counters ---------- */
function initCounters() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = Number(el.dataset.count);
            const start = performance.now();
            const dur = prefersReducedMotion ? 0 : 1400;
            const step = (now) => {
                const p = dur ? Math.min((now - start) / dur, 1) : 1;
                el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            io.unobserve(el);
        });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach((el) => io.observe(el));
}

/* ---------- Academic progress ---------- */
function initProgress() {
    const COMPLETED = 42; // faltan 2 cursos + la práctica
    const TOTAL = 45;
    const pct = (COMPLETED / TOTAL) * 100;
    const box = $('#progress');
    const fill = $('#progress-fill');
    const value = $('#progress-value');
    if (!box) return;

    const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        fill.style.width = `${pct}%`;
        const start = performance.now();
        const step = (now) => {
            const p = Math.min((now - start) / 1800, 1);
            value.textContent = (pct * (1 - Math.pow(1 - p, 3))).toFixed(p < 1 ? 0 : 1);
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
    }, { threshold: 0.4 });
    io.observe(box);
}

/* ---------- Project filters ---------- */
function initFilters() {
    const btns = $$('.filter');
    const cards = $$('.project');
    btns.forEach((btn) => {
        btn.addEventListener('click', () => {
            btns.forEach((b) => b.classList.toggle('is-active', b === btn));
            const f = btn.dataset.filter;
            cards.forEach((card) => {
                const show = f === 'all' || card.dataset.category === f;
                card.classList.toggle('is-hidden', !show);
                if (show) {
                    card.classList.add('is-visible');
                    card.animate?.([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)' });
                }
            });
            // Cuando se filtra, las tarjetas destacadas ocupan una fila completa igualmente
        });
    });
}

/* ---------- Certificates: toggle + lightbox ---------- */
function initCerts() {
    const toggle = $('#certs-toggle');
    const more = $('#certs-more');
    if (toggle && more) {
        $$('.cert', more).forEach((c, i) => c.style.setProperty('--i', i));
        toggle.addEventListener('click', () => {
            const open = more.hidden;
            more.hidden = !open;
            toggle.setAttribute('aria-expanded', String(open));
            toggle.querySelector('i').className = open ? 'fas fa-minus' : 'fas fa-plus';
            toggle.querySelector('span').textContent = open ? 'Ver menos' : 'Ver las 12 restantes';
            if (!open) $('#certifications').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    const lb = $('#lightbox');
    const img = $('#lightbox-img');
    const close = () => { lb.hidden = true; img.src = ''; document.body.style.overflow = ''; };
    $$('.cert[data-img]').forEach((c) => {
        c.addEventListener('click', () => {
            img.src = encodeURI(c.dataset.img);
            img.alt = c.querySelector('.cert__title')?.textContent || 'Certificado';
            lb.hidden = false;
            document.body.style.overflow = 'hidden';
            $('#lightbox-close').focus();
        });
    });
    lb?.addEventListener('click', (e) => { if (e.target !== img) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) close(); });
}

/* ---------- Copy email ---------- */
function initCopyEmail() {
    const btn = $('#copy-email');
    if (!btn) return;
    btn.addEventListener('click', async () => {
        const email = btn.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            toast('Correo copiado ✓');
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}

function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('is-visible'), 2200);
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
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando…';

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
            status.textContent = '¡Mensaje enviado! Te responderé pronto.';
            btn.innerHTML = '<i class="fas fa-check"></i> Enviado';
        } catch (err) {
            console.error(err);
            status.classList.add('err');
            status.textContent = 'Hubo un error al enviar. Puedes escribirme directo a quirosandres230@gmail.com';
            btn.innerHTML = original;
        } finally {
            setTimeout(() => { btn.disabled = false; btn.innerHTML = original; }, 3000);
        }
    });

    $$('input, textarea', form).forEach((f) =>
        f.addEventListener('input', () => f.closest('.field').classList.remove('is-invalid')));
}

/* ---------- Subtle 3D tilt on profile ---------- */
function initTilt() {
    const el = $('.tilt');
    if (!el || prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;
    el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
}

/* ---------- GitHub live data ---------- */
const LANG_COLORS = {
    TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', 'C#': '#178600', Java: '#b07219',
    'C++': '#f34b7d', C: '#555555', HTML: '#e34c26', CSS: '#663399', 'Jupyter Notebook': '#DA5B0B',
};

async function initGitHub() {
    const list = $('#repos');
    if (!list) return;
    list.innerHTML = '<div class="repo card repo--skeleton"></div>'.repeat(3);

    const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ago = (iso) => {
        const days = Math.round((Date.now() - new Date(iso)) / 864e5);
        if (days < 1) return 'hoy';
        if (days < 30) return `hace ${days} d`;
        const m = Math.round(days / 30);
        return m < 12 ? `hace ${m} mes${m > 1 ? 'es' : ''}` : `hace ${Math.round(m / 12)} año${m >= 24 ? 's' : ''}`;
    };

    try {
        const [user, repos] = await Promise.all([
            fetch(`https://api.github.com/users/${GITHUB_USER}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
            fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
        ]);

        $$('[data-gh]').forEach((el) => { el.textContent = user[el.dataset.gh] ?? '—'; });

        const picked = repos.filter((r) => !r.fork && !r.archived && !GITHUB_HIDE.includes(r.name)).slice(0, 6);
        if (!picked.length) throw new Error('sin repos');

        list.innerHTML = picked.map((r) => `
            <a class="repo card" href="${esc(r.html_url)}" target="_blank" rel="noopener">
                <span class="repo__name"><i class="far fa-folder"></i>${esc(r.name)}</span>
                <span class="repo__desc">${esc(r.description || 'Sin descripción todavía.')}</span>
                <span class="repo__meta">
                    ${r.language ? `<span class="repo__lang" style="--c:${LANG_COLORS[r.language] || '#8b5cf6'}">${esc(r.language)}</span>` : ''}
                    ${r.stargazers_count ? `<span><i class="far fa-star"></i> ${r.stargazers_count}</span>` : ''}
                    <span><i class="fas fa-code-commit"></i> ${ago(r.pushed_at)}</span>
                </span>
            </a>`).join('');
        initCardSpotlight();
    } catch (err) {
        console.warn('GitHub API no disponible:', err);
        list.innerHTML = `
            <a class="repo card" href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener">
                <span class="repo__name"><i class="fab fa-github"></i> Ver todos mis repositorios</span>
                <span class="repo__desc">Abre mi perfil de GitHub para ver el código y la actividad más reciente.</span>
            </a>`;
    }
}
