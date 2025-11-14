document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('main-nav');
    const cartBtn = document.getElementById('cart-btn');
    const cartCountEl = document.getElementById('cart-count');
    const addBtns = document.querySelectorAll('.add-to-cart');
    const header = document.getElementById('site-header');

    // Year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile nav toggle (mobile-first)
    hamburger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        hamburger.classList.toggle('active');
        if (isOpen) {
            // show as column on small screens
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = (header.offsetHeight || 72) + 'px';
            nav.style.right = '14px';
            nav.style.background = 'white';
            nav.style.padding = '12px';
            nav.style.borderRadius = '8px';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
            nav.style.zIndex = 80;
        } else {
            nav.style.display = '';
            nav.style.flexDirection = '';
            nav.style.position = '';
            nav.style.top = '';
            nav.style.right = '';
            nav.style.background = '';
            nav.style.padding = '';
            nav.style.borderRadius = '';
            nav.style.boxShadow = '';
            nav.style.zIndex = '';
        }
    });

    // Close nav when any link clicked
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        if (window.innerWidth < 640) {
            nav.classList.remove('open');
            hamburger.classList.remove('active');
            nav.style.display = '';
        }
    }));

    // Add to cart functionality
    let cartCount = 0;
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            cartCount++;
            cartCountEl.textContent = cartCount;

            // small visual feedback on button
            const old = btn.innerHTML;
            btn.innerHTML = 'បានបន្ថែម ✓';
            btn.disabled = true;
            setTimeout(() => { btn.innerHTML = old; btn.disabled = false; }, 1200);

            // bump animation on cart
            cartBtn.style.transform = 'scale(1.08)';
            setTimeout(()=> cartBtn.style.transform = '', 250);
        });
    });

    // Simple slider
    const slides = Array.from(document.querySelectorAll('.slide'));
    const prevBtn = document.querySelector('.slider-control.prev');
    const nextBtn = document.querySelector('.slider-control.next');
    let idx = slides.findIndex(s => s.classList.contains('active')) || 0;

    function showSlide(i){
        slides.forEach(s => s.classList.remove('active'));
        idx = (i + slides.length) % slides.length;
        slides[idx].classList.add('active');
    }

    nextBtn && nextBtn.addEventListener('click', ()=> showSlide(idx+1));
    prevBtn && prevBtn.addEventListener('click', ()=> showSlide(idx-1));

    // Auto-play
    let sliderInterval = setInterval(()=> showSlide(idx+1), 5000);
    // pause on hover
    const hero = document.querySelector('.hero-slider');
    hero && hero.addEventListener('mouseenter', ()=> clearInterval(sliderInterval));
    hero && hero.addEventListener('mouseleave', ()=> sliderInterval = setInterval(()=> showSlide(idx+1), 5000));

    // Sticky header change on scroll
    window.addEventListener('scroll', ()=>{
        if (window.scrollY > 8) header.classList.add('scrolled'); else header.classList.remove('scrolled');
    });

});
