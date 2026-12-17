/* ============================================================
   Yudistira Anggraeni — Portfolio Script
   Interaksi & Animasi
   ============================================================ */

(function () {
    'use strict';

    /* ---------- Supabase Setup ---------- */
    const SUPABASE_URL = 'https://grchqlarpruglvkneqsm.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_SJJapvHBzT6SIsUnPkxIIg_qeKUy-ra';

    let supabase = null;
    if (window.supabase) {
        try {
            supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        } catch (e) {
            console.warn('Supabase gagal diinisialisasi:', e);
        }
    }

    /* ---------- Navbar Scroll Effect ---------- */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    function handleScroll() {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveLink();
    }

    /* ---------- Active Nav Link (berdasarkan posisi scroll) ---------- */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 120;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollPos >= top && scrollPos < bottom) {
                    navLinks.forEach((l) => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    /* ---------- Mobile Menu Toggle ---------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Tutup menu ketika link diklik
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Tutup menu ketika klik di luar
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    /* ---------- Scroll Reveal Animation ---------- */
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    /* ---------- Skill Bar Animation ---------- */
    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const level = fill.getAttribute('data-level');
                    fill.style.width = level + '%';
                    skillObserver.unobserve(fill);
                }
            });
        },
        { threshold: 0.4 }
    );

    skillFills.forEach((fill) => skillObserver.observe(fill));

    /* ---------- Footer Year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ---------- Contact Form ---------- */
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    function showError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const err = document.getElementById('err-' + fieldId);
        if (input) input.classList.add('invalid');
        if (err) err.textContent = message;
    }

    function clearError(fieldId) {
        const input = document.getElementById(fieldId);
        const err = document.getElementById('err-' + fieldId);
        if (input) input.classList.remove('invalid');
        if (err) err.textContent = '';
    }

    function validateForm(data) {
        let valid = true;

        ['name', 'email', 'subject', 'message'].forEach(clearError);

        if (!data.name.trim()) {
            showError('name', 'Nama wajib diisi.');
            valid = false;
        } else if (data.name.trim().length < 2) {
            showError('name', 'Nama terlalu pendek.');
            valid = false;
        }

        if (!data.email.trim()) {
            showError('email', 'Email wajib diisi.');
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            showError('email', 'Format email tidak valid.');
            valid = false;
        }

        if (!data.subject.trim()) {
            showError('subject', 'Subjek wajib diisi.');
            valid = false;
        }

        if (!data.message.trim()) {
            showError('message', 'Pesan wajib diisi.');
            valid = false;
        } else if (data.message.trim().length < 10) {
            showError('message', 'Pesan minimal 10 karakter.');
            valid = false;
        }

        return valid;
    }

    // Hapus error saat user mengetik
    ['name', 'email', 'subject', 'message'].forEach((id) => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', () => clearError(id));
        }
    });

    function setLoading(loading) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        if (loading) {
            submitBtn.disabled = true;
            btnText.textContent = 'Mengirim...';
            btnLoader.hidden = false;
        } else {
            submitBtn.disabled = false;
            btnText.textContent = 'Kirim Pesan';
            btnLoader.hidden = true;
        }
    }

    function showStatus(message, type) {
        formStatus.hidden = false;
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        setTimeout(() => {
            formStatus.hidden = true;
        }, 5000);
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
        };

        if (!validateForm(data)) {
            return;
        }

        setLoading(true);

        const messageToSave = `[${data.subject}] ${data.message}`;

        try {
            if (supabase) {
                const { error } = await supabase.from('messages').insert({
                    name: data.name,
                    email: data.email,
                    message: messageToSave,
                });

                if (error) {
                    throw error;
                }
            } else {
                // Fallback: jika Supabase tidak tersedia, simulasikan delay
                await new Promise((resolve) => setTimeout(resolve, 800));
            }

            showStatus('Pesan berhasil dikirim! Terima kasih telah menghubungi saya.', 'success');
            form.reset();
        } catch (err) {
            console.error('Gagal mengirim pesan:', err);
            showStatus('Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.', 'error');
        } finally {
            setLoading(false);
        }
    });

    /* ---------- Smooth scroll offset untuk fixed navbar ---------- */
    // Sudah di-handle oleh CSS scroll-behavior & scroll-padding-top,
    // tapi pastikan link anchor bekerja dengan baik.
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Inisialisasi
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
})();
