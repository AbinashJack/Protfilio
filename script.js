/* ==========================================================
   Abinash Jaccob - AS400 / IBM i portfolio
   ========================================================== */
(function () {
    'use strict';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    /* ---------- Data ---------- */
    const SKILLS = [
        { group: 'IBM i development' },
        { name: 'RPG / RPGLE (fixed and free format)', type: '*PGM', level: 4 },
        { name: 'CL programming', type: '*PGM', level: 4 },
        { name: 'COBOL/400', type: '*PGM', level: 3 },
        { name: 'DDS (PF, LF, display and printer files)', type: '*FILE', level: 4 },
        { group: 'DB2 for i and data' },
        { name: 'DB2 for i / DB2/400', type: '*DB', level: 4 },
        { name: 'SQL and embedded SQL (SQLRPGLE)', type: '*SQL', level: 4 },
        { name: 'Query/400 and data analysis', type: '*QRY', level: 4 },
        { name: 'Data fixes and reconciliation', type: '*DB', level: 4 },
        { group: 'Production support' },
        { name: 'Incident management (L3)', type: '*ITSM', level: 5 },
        { name: 'Problem management and RCA', type: '*ITSM', level: 5 },
        { name: 'Batch job monitoring and recovery', type: '*OPS', level: 5 },
        { name: 'Change and release support', type: '*ITSM', level: 4 },
        { group: 'IBM i operations' },
        { name: 'Job logs, QSYSOPR and message queues', type: '*OPS', level: 5 },
        { name: 'STRDBG and program debugging', type: '*DBG', level: 4 },
        { name: 'Job schedulers and subsystems', type: '*OPS', level: 4 },
        { name: 'Spool files and output queues', type: '*OPS', level: 4 }
    ];
    const LEVELS = { 3: 'PROFICIENT', 4: 'ADVANCED', 5: 'EXPERT' };

    const COMMANDS = {
        WRKACTJOB: 'See every active job, its CPU use and status. First stop when something looks hung.',
        DSPJOBLOG: 'Read the job log to find the exact message and program where a job failed.',
        WRKSPLF: 'Check spooled output and reports a job produced, or failed to produce.',
        'WRKMSGQ QSYSOPR': 'Watch the system operator queue for inquiry and error messages that need an answer.',
        STRDBG: 'Step through RPG and CL programs in debug to see exactly where the logic goes wrong.',
        STRSQL: 'Query DB2 for i interactively to analyse data and confirm a fix.',
        RUNSQLSTM: 'Run a reviewed SQL script for a controlled, repeatable data correction.',
        WRKOBJLCK: 'Find which job is holding a lock on an object or record and blocking others.',
        WRKSBMJOB: 'Track submitted batch jobs and where each one is in the cycle.',
        WRKOUTQ: 'Manage output queues and route or release held reports.',
        DSPFD: 'Inspect a file\u2019s description, members, keys and record counts.',
        DSPPGMREF: 'See which files and programs a program uses before changing it.'
    };

    const TYPING = [
        'WRKACTJOB',
        'L3 production support',
        'batch cycle recovery',
        'root-cause analysis',
        'RPGLE / CL debugging',
        'DB2 for i data fixes'
    ];

    /* ---------- Boot screen ---------- */
    function boot() {
        const el = $('#boot');
        if (!el) return Promise.resolve();
        let seen = false;
        try { seen = sessionStorage.getItem('booted') === '1'; } catch (e) { /* ignore */ }
        if (reduceMotion || seen) { el.remove(); return Promise.resolve(); }

        document.body.classList.add('booting');
        const log = $('#bootLog');
        const lines = [
            'IPL in progress . . . . . . . . . . . .  OK',
            'Starting subsystem QSYSWRK  . . . . . .  OK',
            'Starting subsystem QBATCH . . . . . . .  OK',
            'Starting subsystem QINTER . . . . . . .  OK',
            'Loading user profile ABINASH  . . . . .  OK',
            '',
            'Sign-on display ready.'
        ];
        return new Promise(resolve => {
            let i = 0, done = false, timer;
            const finish = () => {
                if (done) return;
                done = true;
                clearTimeout(timer);
                try { sessionStorage.setItem('booted', '1'); } catch (e) { /* ignore */ }
                el.classList.add('done');
                document.body.classList.remove('booting');
                ['keydown', 'click', 'touchstart'].forEach(ev => window.removeEventListener(ev, finish));
                setTimeout(() => el.remove(), 500);
                resolve();
            };
            const step = () => {
                if (i < lines.length) {
                    log.textContent += lines[i++] + '\n';
                    timer = setTimeout(step, 170);
                } else {
                    timer = setTimeout(finish, 450);
                }
            };
            ['keydown', 'click', 'touchstart'].forEach(ev => window.addEventListener(ev, finish, { passive: true }));
            step();
        });
    }

    /* ---------- Clock / date ---------- */
    function clock() {
        const d = $('#sysDate'), c = $('#oiaClock'), y = $('#year');
        const pad = n => String(n).padStart(2, '0');
        const tick = () => {
            const now = new Date();
            if (d) d.textContent = `${pad(now.getMonth() + 1)}/${pad(now.getDate())}/${String(now.getFullYear()).slice(2)}`;
            if (c) c.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        };
        if (y) y.textContent = new Date().getFullYear();
        tick();
        setInterval(tick, 1000);
    }

    /* ---------- Navigation ---------- */
    function nav() {
        const topbar = $('#topbar');
        const toggle = $('.menu-toggle');
        const menu = $('#fkeys');
        const links = $$('.fkeys .fkey');

        const setOpen = open => {
            menu.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        };
        toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
        links.forEach(l => l.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

        const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Highlight the function key of the section in view
        const sections = links.map(l => $(l.getAttribute('href'))).filter(Boolean);
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                const id = '#' + en.target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => io.observe(s));
    }

    /* ---------- Typing effect ---------- */
    function typing() {
        const el = $('#typing');
        if (!el) return;
        if (reduceMotion) { el.textContent = TYPING.join(' \u00b7 '); return; }
        let w = 0, c = 0, del = false;
        const loop = () => {
            const word = TYPING[w];
            c += del ? -1 : 1;
            el.textContent = word.slice(0, c);
            let delay = del ? 45 : 85;
            if (!del && c === word.length) { del = true; delay = 1600; }
            else if (del && c === 0) { del = false; w = (w + 1) % TYPING.length; delay = 350; }
            setTimeout(loop, delay);
        };
        loop();
    }

    /* ---------- Skills table ---------- */
    function skills() {
        const table = $('.skill-table');
        if (!table) return;
        const frag = document.createDocumentFragment();
        SKILLS.forEach(s => {
            if (s.group) {
                const g = document.createElement('div');
                g.className = 'skill-group';
                g.setAttribute('role', 'row');
                g.textContent = s.group;
                frag.appendChild(g);
                return;
            }
            const row = document.createElement('div');
            row.className = 'skill-row';
            row.setAttribute('role', 'row');
            const bars = Array.from({ length: 5 }, (_, i) => `<i data-on="${i < s.level ? 1 : 0}"></i>`).join('');
            row.innerHTML =
                `<span class="opt" role="cell" aria-hidden="true">&nbsp;</span>` +
                `<span class="nm" role="cell"></span>` +
                `<span class="ty" role="cell"></span>` +
                `<span class="lvl" role="cell"><span class="lvl-bar" aria-hidden="true">${bars}</span><span class="lvl-txt"></span></span>` +
                `<span class="st" role="cell">*ACTIVE</span>`;
            row.querySelector('.nm').textContent = s.name;
            row.querySelector('.ty').textContent = s.type;
            row.querySelector('.lvl-txt').textContent = LEVELS[s.level];
            row.querySelector('.lvl').setAttribute('aria-label', LEVELS[s.level].toLowerCase());
            row.addEventListener('mouseenter', () => { row.querySelector('.opt').textContent = '5'; });
            row.addEventListener('mouseleave', () => { row.querySelector('.opt').innerHTML = '&nbsp;'; });
            frag.appendChild(row);
        });
        table.appendChild(frag);

        // Light up the level bars when the table scrolls into view
        const light = () => $$('.lvl-bar i', table).forEach((b, i) => {
            if (b.dataset.on !== '1') return;
            if (reduceMotion) b.classList.add('on');
            else setTimeout(() => b.classList.add('on'), 15 * i);
        });
        const io = new IntersectionObserver(es => {
            if (es.some(e => e.isIntersecting)) { light(); io.disconnect(); }
        }, { threshold: 0.15 });
        io.observe(table);
    }

    /* ---------- Command chips ---------- */
    function chips() {
        const list = $('#cmdChips'), desc = $('#chipDesc');
        if (!list) return;
        const show = (name, btn) => {
            $$('button', list).forEach(b => b.classList.toggle('on', b === btn));
            desc.innerHTML = '';
            const b = document.createElement('b');
            b.textContent = name + ': ';
            desc.append(b, document.createTextNode(COMMANDS[name]));
        };
        Object.keys(COMMANDS).forEach(name => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = name;
            btn.addEventListener('mouseenter', () => show(name, btn));
            btn.addEventListener('focus', () => show(name, btn));
            btn.addEventListener('click', () => show(name, btn));
            li.appendChild(btn);
            list.appendChild(li);
        });
    }

    /* ---------- Command line ---------- */
    function commandLine() {
        const form = $('#cmdForm'), input = $('#cmd'), out = $('#cmdOut');
        if (!form) return;
        const go = id => { const t = $(id); if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); };
        const routes = {
            HELP: () => ({ ok: true, msg: 'Commands: DSPUSRPRF (profile), WRKSKL (skills), DSPJOBLOG (work), SNDMSG (contact), WRKACTJOB, SIGNOFF' }),
            '1': () => (go('#about'), { ok: true, msg: 'Displaying user profile...' }),
            DSPUSRPRF: () => (go('#about'), { ok: true, msg: 'Displaying user profile...' }),
            WRKSKL: () => (go('#skills'), { ok: true, msg: 'Working with skills...' }),
            DSPJOBLOG: () => (go('#work'), { ok: true, msg: 'Displaying job log...' }),
            SNDMSG: () => (go('#contact'), { ok: true, msg: 'Opening Send Message...' }),
            WRKACTJOB: () => ({ ok: true, msg: 'QINTER    ABINASH    L3SUPPORT   RUN   CPU 0.4%   Status: available for new roles' }),
            SIGNOFF: () => ({ ok: true, msg: 'Nice try. This session stays signed on. Type SNDMSG to get in touch.' }),
            CLEAR: () => ({ ok: true, msg: '' })
        };
        form.addEventListener('submit', e => {
            e.preventDefault();
            const raw = input.value.trim().toUpperCase();
            if (!raw) return;
            const key = raw.split(/\s+/)[0];
            const fn = routes[raw] || routes[key];
            let res;
            if (fn) res = fn();
            else {
                const name = key.slice(0, 10);
                res = { ok: false, msg: `CPD0030  Command ${name} in library *LIBL not found. Type HELP for commands.` };
            }
            out.className = 'cmd-out ' + (res.ok ? 'ok' : 'err');
            out.textContent = res.msg;
            input.value = '';
        });
    }

    /* ---------- Reveal on scroll ---------- */
    function reveal() {
        const els = $$('.reveal');
        if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        els.forEach(e => io.observe(e));
    }

    /* ---------- Contact form: opens the visitor's mail app ---------- */
    function contact() {
        const form = $('#contactForm'), msg = $('#formMsg');
        if (!form) return;
        form.addEventListener('submit', e => {
            e.preventDefault();
            let bad = null;
            $$('input, textarea', form).forEach(f => {
                const ok = f.checkValidity() && f.value.trim() !== '';
                f.closest('.ff').classList.toggle('invalid', !ok);
                if (!ok && !bad) bad = f;
            });
            if (bad) {
                msg.className = 'form-msg err';
                msg.textContent = 'CPD0084  Required field missing or not valid. Correct the highlighted field.';
                bad.focus();
                return;
            }
            const v = n => form.elements[n].value.trim();
            const body = `${v('message')}\n\n-- \n${v('name')}\n${v('email')}`;
            const href = 'mailto:abinash.jack2000@gmail.com' +
                '?subject=' + encodeURIComponent(v('subject')) +
                '&body=' + encodeURIComponent(body);
            msg.className = 'form-msg ok';
            msg.textContent = 'CPC0000  Message prepared. Your email app will open so you can send it.';
            window.location.href = href;
        });
        $$('input, textarea', form).forEach(f =>
            f.addEventListener('input', () => f.closest('.ff').classList.remove('invalid')));
    }

    /* ---------- Init ---------- */
    skills();
    chips();
    nav();
    clock();
    commandLine();
    contact();
    boot().then(() => { reveal(); typing(); });
})();
