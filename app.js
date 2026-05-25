/* ==========================================================================
   AURA & CO. LUXURY APPLICATION LOGIC (app.js)
   Integrates GSAP, ScrollTrigger, Lenis Smooth Scroll, Swiper & eCommerce State
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. LUXURY PRODUCT CATALOG DATABASE
       ========================================================================== */
    const PRODUCTS = [
        {
            id: 1,
            name: "L'HOMME Silk Blazer",
            brand: "AURA HOMME",
            category: "clothing",
            price: 850.00,
            originalPrice: null,
            rating: 5,
            badge: "NEW ARRIVAL",
            mainImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800",
            sku: "AR-HB-101",
            description: "Exquisitely tailored silk-blend modern blazer featuring an unstructured shoulder contour, custom double-layered silk lapels, and hand-finished double vents. A masterpiece of noble menswear structure."
        },
        {
            id: 2,
            name: "Asymmetrical Drape Dress",
            brand: "AURA COUTURE",
            category: "clothing",
            price: 620.00,
            originalPrice: null,
            rating: 5,
            badge: "EDITORIAL SELECTION",
            mainImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800",
            sku: "AR-CD-202",
            description: "An elegant, asymmetrical drape dress meticulously gathered at the waist to produce a sweeping organic cascade. Crafted in premium mid-weight Italian viscose for an exceptionally graceful fluid silhouette."
        },
        {
            id: 3,
            name: "MÉLANGE Pleated Trench Coat",
            brand: "AURA EDIT",
            category: "clothing",
            price: 1250.00,
            originalPrice: null,
            rating: 4,
            badge: "TIMELESS ARCHIVE",
            mainImage: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800",
            sku: "AR-TC-303",
            description: "A striking minimalist trench coat displaying layered double-breasted storm shields, clean pleated back vents, and custom horn belt buckles. Engineered to flow with a magnificent, structured weight."
        },
        {
            id: 4,
            name: "NOIR Suede Ankle Boot",
            brand: "AURA SHOES",
            category: "shoes",
            price: 790.00,
            originalPrice: null,
            rating: 5,
            badge: "HANDCRAFTED",
            mainImage: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800",
            sku: "AR-SB-404",
            description: "Hand-sculpted suede boots presenting clean back zipper seam details, fully leather-lined cushioning layers, and refined, stacked solid wood block heels. A minimalist statement."
        },
        {
            id: 5,
            name: "TERRA Crocodile Shoulder Bag",
            brand: "AURA BAGS",
            category: "bags",
            price: 1150.00,
            originalPrice: 1450.00,
            rating: 5,
            badge: "20% PRIVÉ",
            mainImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800",
            sku: "AR-LB-505",
            description: "Stunning structured luxury shoulder bag modeled in deep-embossed crocodile leather. Adorned with brushed brass geometric clasps, soft suede compartments, and dynamic adjustable shoulder straps."
        },
        {
            id: 6,
            name: "SOLÈS Minimal Leather Loafers",
            brand: "AURA SHOES",
            category: "shoes",
            price: 680.00,
            originalPrice: null,
            rating: 4,
            badge: "NEW SEASON",
            mainImage: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1614252329306-448e64590a87?q=80&w=800",
            sku: "AR-SL-606",
            description: "Timeless luxury loafers utilizing an incredibly soft, glove-like premium calfskin leather body. Built with clean hand-stitched moccasin seams and durable flex-ribbed rubber outsoles for exceptional elegance."
        },
        {
            id: 7,
            name: "LUMIÈRE Pearl Drop Earrings",
            brand: "AURA JEWELRY",
            category: "accessories",
            price: 350.00,
            originalPrice: null,
            rating: 5,
            badge: "BESPOKE CAPSULE",
            mainImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800",
            sku: "AR-JA-707",
            description: "Lustrous freshwater baroque pearls suspended beautifully from minimal 18k solid gold sculptural loops. Each organic pearl is completely unique, offering an asymmetrical high-end design detail."
        },
        {
            id: 8,
            name: "OMBRÉ Tortoise Sunglasses",
            brand: "AURA ACCESSORIES",
            category: "accessories",
            price: 420.00,
            originalPrice: null,
            rating: 5,
            badge: "CLASSIC",
            mainImage: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800",
            hoverImage: "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=800",
            sku: "AR-AG-808",
            description: "Chic luxury sunglasses structured with custom, hand-polished thick tortoise acetate sheets, premium polarized UV-protection mineral glass lenses, and heavy-duty 5-bar gold hinges."
        }
    ];

    /* ==========================================================================
       2. ECOMMERCE APPLICATION STATE
       ========================================================================== */
    let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('aura_wishlist')) || [];
    
    // Core DOM Elements
    const cartBtn = document.getElementById('cart-btn');
    const wishlistBtn = document.getElementById('wishlist-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmptyState = document.getElementById('cart-empty-state');
    const cartDrawerFooter = document.getElementById('cart-drawer-footer');
    const cartBadge = document.getElementById('cart-badge');
    const cartDrawerCount = document.getElementById('cart-drawer-count');
    const wishlistBadge = document.getElementById('wishlist-badge');
    const subtotalAmt = document.getElementById('cart-subtotal-amount');
    const shippingMsg = document.getElementById('shipping-tracker-msg');
    const shippingProgressFill = document.getElementById('tracker-progress-fill');
    
    // Alert Persistent Banner
    const stickyCartAlert = document.getElementById('sticky-cart-alert');
    const alertDrawerOpenBtn = document.getElementById('alert-drawer-open');
    const drawerContinueBtn = document.getElementById('drawer-continue-shopping');
    const continueShoppingBtn = document.getElementById('continue-shopping');

    /* ==========================================================================
       3. PREMIUM PRELOADER ANIMATION
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    const preloaderCounter = document.querySelector('.preloader-counter');
    const preloaderLogo = document.querySelector('.preloader-logo');
    const preloaderLine = document.querySelector('.preloader-line');
    
    document.body.classList.add('preloader-active');
    
    let count = 0;
    const countInterval = setInterval(() => {
        count += Math.floor(Math.random() * 4) + 1;
        if (count >= 100) {
            count = 100;
            clearInterval(countInterval);
            
            // GSAP Preloader Outro Sequence
            const tl = gsap.timeline({
                onComplete: () => {
                    preloader.style.display = 'none';
                    document.body.classList.remove('preloader-active');
                    // Trigger initial animations for active hero elements
                    gsap.fromTo('.hero-slide .fade-in-up', {
                        opacity: 0,
                        y: 40
                    }, {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: 'power3.out'
                    });
                }
            });
            
            tl.to(preloaderCounter, { opacity: 0, duration: 0.3 })
              .to(preloaderLine, { left: '100%', duration: 0.5, ease: 'power2.inOut' }, '-=0.1')
              .to(preloaderLogo, { opacity: 0, y: -30, duration: 0.5, ease: 'power3.in' }, '-=0.1')
              .to(preloader, {
                  y: '-100%',
                  duration: 0.8,
                  ease: 'power4.inOut'
              });
        }
        
        preloaderCounter.textContent = count < 10 ? '0' + count : count;
        preloaderLine.style.left = (-100 + count) + '%';
    }, 45);

    // Fade logo in at start
    gsap.to(preloaderLogo, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 });


    /* ==========================================================================
       4. INTERACTIVE CUSTOM CURSOR
       ========================================================================== */
    const cursorDot = document.querySelector('.custom-cursor-dot');
    const cursorCircle = document.querySelector('.custom-cursor-circle');
    
    if (cursorDot && cursorCircle) {
        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let circleX = 0, circleY = 0;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        // Loop interpolation for smooth cursor trail
        const updateCursor = () => {
            // Dot: highly responsive, slight delay
            dotX += (mouseX - dotX) * 0.25;
            dotY += (mouseY - dotY) * 0.25;
            
            // Circle: slow lag for floating aesthetic
            circleX += (mouseX - circleX) * 0.12;
            circleY += (mouseY - circleY) * 0.12;
            
            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
            
            cursorCircle.style.left = `${circleX}px`;
            cursorCircle.style.top = `${circleY}px`;
            
            requestAnimationFrame(updateCursor);
        };
        
        updateCursor();
        
        // Growth state on interactive element hovers
        const hoverables = document.querySelectorAll('a, button, .filter-btn, .product-wishlist-btn, .swatch-btn, .hotspot-pin-btn, .swiper-nav-arrow, .product-media-wrapper');
        
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-active');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-active');
            });
        });
        
        // Dynamically add hover actions to dynamically inserted elements
        const refreshCursorHovers = () => {
            const dynamicHoverables = document.querySelectorAll('.product-action-icon, .product-action-text-btn, .cart-item-remove-btn, .cart-qty-btn');
            dynamicHoverables.forEach(el => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
            });
        };
        window.refreshCursorHovers = refreshCursorHovers;
    }


    /* ==========================================================================
       5. LENIS SMOOTH MOMENTUM SCROLLING
       ========================================================================== */
    const lenis = new Lenis({
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium exponential curve
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });
    
    // Connect ScrollTrigger to Lenis frame updates
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);
    
    // Scroll event: dynamic sticky navigation transitions
    const navbar = document.getElementById('navbar');
    lenis.on('scroll', (e) => {
        if (e.scroll > 80) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Smooth anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                lenis.scrollTo(target, {
                    offset: -80,
                    duration: 1.2
                });
                
                // If mobile drawer open, close it
                const mobileDrawer = document.getElementById('mobile-menu');
                const hamburger = document.getElementById('hamburger-btn');
                if (mobileDrawer.classList.contains('open')) {
                    mobileDrawer.classList.remove('open');
                    hamburger.classList.remove('open');
                }
            }
        });
    });


    /* ==========================================================================
       6. GSAP SCROLLTRIGGER REVEALS & stats PARALLAX
       ========================================================================== */
    gsap.registerPlugin(ScrollTrigger);
    
    // Parallax scaling for Hero image
    gsap.to('.hero-bg-img', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Scroll reveal headers
    const sectionHeaders = document.querySelectorAll('.section-header-centered, .section-header-split');
    sectionHeaders.forEach(header => {
        gsap.from(header.querySelectorAll('.section-pre-title, .section-main-title, .section-gold-divider, p'), {
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });
    
    // Statistics counter reveal animation
    const statsSection = document.querySelector('.collection-banner-section');
    if (statsSection) {
        const stats = statsSection.querySelectorAll('.stat-number');
        
        gsap.from(statsSection.querySelectorAll('.banner-inner-box > *'), {
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: statsSection,
                start: 'top 75%'
            }
        });
        
        ScrollTrigger.create({
            trigger: statsSection,
            start: 'top 70%',
            onEnter: () => {
                stats.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let currentVal = 0;
                    const duration = 2; // secs
                    const startTime = performance.now();
                    
                    const animateCount = (timestamp) => {
                        const elapsed = (timestamp - startTime) / 1000;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // Ease Out Quad
                        const easeVal = progress * (2 - progress);
                        currentVal = Math.floor(easeVal * target);
                        stat.textContent = currentVal;
                        
                        if (progress < 1) {
                            requestAnimationFrame(animateCount);
                        } else {
                            stat.textContent = target;
                        }
                    };
                    requestAnimationFrame(animateCount);
                });
            }
        });
    }

    // Parallax scrolling layout reveal for category grids
    const categoryBoxes = document.querySelectorAll('.categories-custom-grid .category-box');
    gsap.from(categoryBoxes, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.categories-custom-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    // Masonry Lookbook columns reveals
    gsap.from('.lookbook-masonry .lookbook-col', {
        opacity: 0,
        y: 80,
        duration: 1.4,
        stagger: 0.25,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: '.lookbook-masonry',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });


    /* ==========================================================================
       7. SWIPER SLIDERS INITIALIZATION
       ========================================================================== */
    // Hero Swiper
    const heroSwiper = new Swiper('.hero-swiper', {
        loop: true,
        speed: 1200,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 7000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.hero-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.hero-next-btn',
            prevEl: '.hero-prev-btn',
        },
    });

    // New Arrivals Swiper
    const arrivalsSwiper = new Swiper('.arrivals-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 16,
        speed: 800,
        grabCursor: true,
        navigation: {
            nextEl: '.arrivals-next-btn',
            prevEl: '.arrivals-prev-btn',
        },
        breakpoints: {
            600: {
                slidesPerView: 2.2,
                spaceBetween: 20
            },
            1024: {
                slidesPerView: 3.2,
                spaceBetween: 24
            },
            1400: {
                slidesPerView: 4,
                spaceBetween: 30
            }
        }
    });

    // Testimonial Swiper
    const testimonialSwiper = new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 800,
        effect: 'slide',
        autoplay: {
            delay: 6000,
            disableOnInteraction: true
        },
        pagination: {
            el: '.testimonial-pagination',
            clickable: true
        }
    });


    /* ==========================================================================
       8. DYNAMIC PRODUCT GRID & AJAX FILTERS
       ========================================================================== */
    const mainGrid = document.getElementById('main-product-grid');
    const arrivalsCarousel = document.getElementById('arrivals-product-carousel');
    const filterButtons = document.querySelectorAll('.product-filter-bar .filter-btn');

    // Create single product HTML card template
    const createProductCard = (prod) => {
        const hasSale = prod.originalPrice !== null;
        const discountPercentage = hasSale ? Math.round((1 - (prod.price / prod.originalPrice)) * 100) : 0;
        const isWishlisted = wishlist.includes(prod.id);
        
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= prod.rating) {
                starsHTML += '<i class="fa-solid fa-star"></i>';
            } else {
                starsHTML += '<i class="fa-regular fa-star"></i>';
            }
        }

        return `
            <div class="product-card" data-category="${prod.category}" data-id="${prod.id}">
                <div class="product-media-wrapper">
                    <!-- Badges -->
                    <div class="product-badges">
                        ${hasSale ? `<span class="badge badge-sale">-${discountPercentage}%</span>` : ''}
                        ${prod.badge && !hasSale ? `<span class="badge badge-new">${prod.badge}</span>` : ''}
                    </div>

                    <!-- Wishlist button -->
                    <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${prod.id}" aria-label="Add to wishlist">
                        <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
                    </button>

                    <!-- Double image swap -->
                    <img src="${prod.mainImage}" alt="${prod.name}" class="product-img" loading="lazy">
                    <img src="${prod.hoverImage}" alt="${prod.name}" class="product-img-hover" loading="lazy">

                    <!-- Actions Overlay Drawer -->
                    <div class="product-hover-actions">
                        <button class="product-action-icon quick-view-trigger" data-id="${prod.id}" title="Quick View">
                            <i class="fa-solid fa-expand"></i>
                        </button>
                        <button class="product-action-text-btn quick-add-btn" data-id="${prod.id}">
                            ADD TO BAG
                        </button>
                    </div>
                </div>

                <!-- Product Details Information -->
                <div class="product-details-info">
                    <span class="prod-brand">${prod.brand}</span>
                    <h3 class="prod-title"><a href="#" class="quick-view-trigger" data-id="${prod.id}">${prod.name}</a></h3>
                    <div class="prod-rating-row text-gold">
                        ${starsHTML}
                    </div>
                    <div class="prod-price-row">
                        ${hasSale ? `<span class="price-original">$${prod.originalPrice.toFixed(2)}</span>` : ''}
                        <span class="price-current">$${prod.price.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    };

    // Render static lists initially
    const renderProducts = (filtered = PRODUCTS) => {
        if (!mainGrid) return;
        mainGrid.innerHTML = filtered.map(prod => createProductCard(prod)).join('');
        
        // Refresh cursor attachments
        if (window.refreshCursorHovers) window.refreshCursorHovers();
        attachProductCardListeners();
    };

    const renderArrivalsCarousel = () => {
        if (!arrivalsCarousel) return;
        // Filter latest arrivals
        const sortedArrivals = [...PRODUCTS].slice(0, 5);
        arrivalsCarousel.innerHTML = sortedArrivals.map(prod => `
            <div class="swiper-slide">
                ${createProductCard(prod)}
            </div>
        `).join('');
        
        arrivalsSwiper.update();
        if (window.refreshCursorHovers) window.refreshCursorHovers();
        attachProductCardListeners();
    };

    // AJAX Category Filter mechanism
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            // Toggle active state styling
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Stagger GSAP animation transition swap
            gsap.to('#main-product-grid .product-card', {
                opacity: 0,
                y: 30,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.in',
                onComplete: () => {
                    const filtered = filterValue === 'all' 
                        ? PRODUCTS 
                        : PRODUCTS.filter(p => p.category === filterValue);
                    
                    renderProducts(filtered);

                    // Fade in new products
                    gsap.fromTo('#main-product-grid .product-card', {
                        opacity: 0,
                        y: 30
                    }, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        stagger: 0.05,
                        ease: 'power3.out'
                    });
                }
            });
        });
    });

    // Handle initial list display
    renderProducts();
    renderArrivalsCarousel();

    // Hook in mega-menu category triggers as well
    document.querySelectorAll('.mega-links a[data-filter]').forEach(megaLink => {
        megaLink.addEventListener('click', (e) => {
            const filter = megaLink.getAttribute('data-filter');
            const correspondingBtn = document.querySelector(`.product-filter-bar button[data-filter='${filter}']`);
            if (correspondingBtn) {
                lenis.scrollTo('#trending', { offset: -80 });
                correspondingBtn.click();
            }
        });
    });


    /* ==========================================================================
       9. WISHLIST & CART DRAWER HANDLERS
       ========================================================================== */
    // Open/Close Shopping cart drawer
    const openCartDrawer = () => {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.classList.add('preloader-active'); // locks main page scroll
    };

    const closeCartDrawer = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.classList.remove('preloader-active');
    };

    cartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);
    continueShoppingBtn.addEventListener('click', closeCartDrawer);
    if (drawerContinueBtn) drawerContinueBtn.addEventListener('click', closeCartDrawer);

    // Save and Render Cart items dynamically
    const updateCartDOM = () => {
        // Quantities counter
        const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);
        cartBadge.textContent = totalItemsCount;
        cartDrawerCount.textContent = totalItemsCount;
        
        // Show / Hide empty state elements
        if (cart.length === 0) {
            cartEmptyState.style.display = 'block';
            cartDrawerFooter.style.display = 'none';
            cartItemsList.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartDrawerFooter.style.display = 'block';
            cartItemsList.style.display = 'block';
            
            // Build items list
            cartItemsList.innerHTML = cart.map(item => {
                const prod = PRODUCTS.find(p => p.id === item.id);
                if (!prod) return '';
                
                return `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="cart-item-img-box">
                            <img src="${prod.mainImage}" alt="${prod.name}">
                        </div>
                        <div class="cart-item-info">
                            <h4 class="cart-item-name">${prod.name}</h4>
                            <span class="cart-item-meta">Size: ${item.size} / Color: ${item.color}</span>
                            <div class="cart-item-qty-row">
                                <div class="cart-qty-ctrl">
                                    <button class="cart-qty-btn cart-minus-btn" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}"><i class="fa-solid fa-minus"></i></button>
                                    <span class="cart-qty-num">${item.qty}</span>
                                    <button class="cart-qty-btn cart-plus-btn" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}"><i class="fa-solid fa-plus"></i></button>
                                </div>
                                <span class="cart-item-price">$${(prod.price * item.qty).toFixed(2)}</span>
                            </div>
                        </div>
                        <button class="cart-item-remove-btn cart-remove-item" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}" aria-label="Remove item">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                `;
            }).join('');
        }

        // Subtotals calculation
        const subtotal = cart.reduce((acc, item) => {
            const prod = PRODUCTS.find(p => p.id === item.id);
            return acc + (prod ? prod.price * item.qty : 0);
        }, 0);

        subtotalAmt.textContent = `$${subtotal.toFixed(2)}`;

        // Shipping tracker ($500 free courier delivery goal)
        const target = 500.00;
        if (subtotal >= target) {
            shippingMsg.innerHTML = '<i class="fa-solid fa-circle-check text-gold"></i> Congratulations! You have unlocked complimentary **VIP Express courier delivery**.';
            shippingProgressFill.style.width = '100%';
        } else {
            const diff = target - subtotal;
            shippingMsg.innerHTML = `You are only <strong class="text-gold">$${diff.toFixed(2)}</strong> away from complimentary **VIP Express courier delivery**.`;
            shippingProgressFill.style.width = `${Math.min((subtotal / target) * 100, 100)}%`;
        }

        // Save local copy
        localStorage.setItem('aura_cart', JSON.stringify(cart));
        
        // Refresh cursor triggers inside cart
        if (window.refreshCursorHovers) window.refreshCursorHovers();
        attachCartQtyListeners();
    };

    // Add to cart logical handler
    const addToCart = (id, qty = 1, size = "M", color = "Beige") => {
        const existingItemIndex = cart.findIndex(item => item.id === id && item.size === size && item.color === color);
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].qty += qty;
        } else {
            cart.push({ id, qty, size, color });
        }

        updateCartDOM();
        triggerCartAlert();
    };

    // Trigger Sticky Alert Banner
    const triggerCartAlert = () => {
        stickyCartAlert.classList.add('open');
        setTimeout(() => {
            stickyCartAlert.classList.remove('open');
        }, 4000);
    };

    alertDrawerOpenBtn.addEventListener('click', () => {
        stickyCartAlert.classList.remove('open');
        openCartDrawer();
    });

    // Wishlist storage handler
    const toggleWishlist = (id) => {
        const index = wishlist.indexOf(id);
        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(id);
        }

        wishlistBadge.textContent = wishlist.length;
        localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
        
        // Update styling on cards
        document.querySelectorAll(`.product-wishlist-btn[data-id='${id}']`).forEach(btn => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            if (btn.classList.contains('active')) {
                icon.className = 'fa-solid fa-heart';
            } else {
                icon.className = 'fa-regular fa-heart';
            }
        });
    };

    // Attach click listeners to cards
    function attachProductCardListeners() {
        // Quick add buttons
        document.querySelectorAll('.quick-add-btn').forEach(btn => {
            btn.replaceWith(btn.cloneNode(true)); // Prevents double listener binds
        });

        document.querySelectorAll('.quick-add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id, 1, "M", "Beige");
            });
        });

        // Wishlist buttons
        document.querySelectorAll('.product-wishlist-btn').forEach(btn => {
            btn.replaceWith(btn.cloneNode(true));
        });

        document.querySelectorAll('.product-wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = parseInt(btn.getAttribute('data-id'));
                toggleWishlist(id);
            });
        });

        // Quick View triggers
        document.querySelectorAll('.quick-view-trigger').forEach(btn => {
            btn.replaceWith(btn.cloneNode(true));
        });

        document.querySelectorAll('.quick-view-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = parseInt(btn.getAttribute('data-id'));
                openQuickView(id);
            });
        });
    }

    // Attach quantity and removal listeners inside active Cart drawer
    function attachCartQtyListeners() {
        document.querySelectorAll('.cart-minus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const size = btn.getAttribute('data-size');
                const color = btn.getAttribute('data-color');
                
                const itemIndex = cart.findIndex(item => item.id === id && item.size === size && item.color === color);
                if (itemIndex > -1) {
                    if (cart[itemIndex].qty > 1) {
                        cart[itemIndex].qty--;
                    } else {
                        cart.splice(itemIndex, 1);
                    }
                    updateCartDOM();
                }
            });
        });

        document.querySelectorAll('.cart-plus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const size = btn.getAttribute('data-size');
                const color = btn.getAttribute('data-color');
                
                const itemIndex = cart.findIndex(item => item.id === id && item.size === size && item.color === color);
                if (itemIndex > -1) {
                    cart[itemIndex].qty++;
                    updateCartDOM();
                }
            });
        });

        document.querySelectorAll('.cart-remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const size = btn.getAttribute('data-size');
                const color = btn.getAttribute('data-color');
                
                cart = cart.filter(item => !(item.id === id && item.size === size && item.color === color));
                updateCartDOM();
            });
        });
    }

    // Pre-initialize Badge values
    wishlistBadge.textContent = wishlist.length;
    updateCartDOM();


    /* ==========================================================================
       10. QUICK VIEW MODAL DETAILS SYSTEM
       ========================================================================== */
    const qviewModal = document.getElementById('quickview-modal');
    const qviewOverlay = document.getElementById('quickview-overlay');
    const closeQviewBtn = document.getElementById('close-quickview');
    
    const qvBrand = document.getElementById('qv-brand');
    const qvTitle = document.getElementById('qv-title');
    const qvStars = document.getElementById('qv-stars');
    const qvPriceOld = document.getElementById('qv-price-old');
    const qvPriceNew = document.getElementById('qv-price-new');
    const qvDescription = document.getElementById('qv-description');
    const qvMainImg = document.getElementById('qv-main-img');
    const qvSku = document.getElementById('qv-sku');
    const qvCategory = document.getElementById('qv-category');
    const qvQtyMinus = document.getElementById('qv-qty-minus');
    const qvQtyPlus = document.getElementById('qv-qty-plus');
    const qvQtyVal = document.getElementById('qv-qty-val');
    const qvAddToCartActionBtn = document.getElementById('qv-add-to-cart-action');

    let currentSelectedQviewProduct = null;
    let selectedQviewSize = "M";
    let selectedQviewColor = "Beige";

    const openQuickView = (id) => {
        const prod = PRODUCTS.find(p => p.id === id);
        if (!prod) return;

        currentSelectedQviewProduct = prod;
        selectedQviewSize = "M";
        selectedQviewColor = "Beige";
        
        // Reset inputs
        qvQtyVal.value = 1;
        
        // Populate DOM elements
        qvBrand.textContent = prod.brand;
        qvTitle.textContent = prod.name;
        qvDescription.textContent = prod.description;
        qvMainImg.src = prod.mainImage;
        qvMainImg.alt = prod.name;
        qvSku.textContent = prod.sku;
        qvCategory.textContent = prod.category.toUpperCase();

        // Ratings Stars
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            starsHTML += i <= prod.rating 
                ? '<i class="fa-solid fa-star"></i>' 
                : '<i class="fa-regular fa-star"></i>';
        }
        qvStars.innerHTML = starsHTML;

        // Pricing
        if (prod.originalPrice !== null) {
            qvPriceOld.style.display = 'inline-block';
            qvPriceOld.textContent = `$${prod.originalPrice.toFixed(2)}`;
        } else {
            qvPriceOld.style.display = 'none';
        }
        qvPriceNew.textContent = `$${prod.price.toFixed(2)}`;

        // Dynamic Swatches controls reset styling
        document.querySelectorAll('.quickview-details .color-swatch').forEach(sw => {
            sw.classList.remove('active');
            if (sw.getAttribute('data-value') === selectedQviewColor) sw.classList.add('active');
        });
        document.querySelectorAll('.quickview-details .size-swatch').forEach(sw => {
            sw.classList.remove('active');
            if (sw.getAttribute('data-value') === selectedQviewSize) sw.classList.add('active');
        });

        // Open Modal visually
        qviewModal.classList.add('open');
        document.body.classList.add('preloader-active');
    };

    const closeQuickView = () => {
        qviewModal.classList.remove('open');
        document.body.classList.remove('preloader-active');
    };

    closeQviewBtn.addEventListener('click', closeQuickView);
    qviewOverlay.addEventListener('click', closeQuickView);

    // Quantity selectors on Quick View modal
    qvQtyMinus.addEventListener('click', () => {
        let currentQty = parseInt(qvQtyVal.value);
        if (currentQty > 1) {
            qvQtyVal.value = currentQty - 1;
        }
    });

    qvQtyPlus.addEventListener('click', () => {
        let currentQty = parseInt(qvQtyVal.value);
        qvQtyVal.value = currentQty + 1;
    });

    // Swatches selection handlers
    document.querySelectorAll('.quickview-details .color-swatch').forEach(swatch => {
        swatch.addEventListener('click', () => {
            document.querySelectorAll('.quickview-details .color-swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            selectedQviewColor = swatch.getAttribute('data-value');
        });
    });

    document.querySelectorAll('.quickview-details .size-swatch').forEach(swatch => {
        swatch.addEventListener('click', () => {
            document.querySelectorAll('.quickview-details .size-swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            selectedQviewSize = swatch.getAttribute('data-value');
        });
    });

    // Add action inside Quick View
    qvAddToCartActionBtn.addEventListener('click', () => {
        if (currentSelectedQviewProduct) {
            const qty = parseInt(qvQtyVal.value);
            addToCart(currentSelectedQviewProduct.id, qty, selectedQviewSize, selectedQviewColor);
            closeQuickView();
            openCartDrawer();
        }
    });


    /* ==========================================================================
       11. EXTRA INTERACTIVE LUXURY FEATURES & countdown
       ========================================================================== */
    // Countdown Timer (Private Sale Section)
    const countdownClock = document.getElementById('countdown-clock');
    if (countdownClock) {
        // Set hard limit date (e.g. 24 hours from current time load)
        const targetDate = new Date();
        targetDate.setHours(targetDate.getHours() + 14); // 14 hours private countdown
        
        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;
            
            if (difference < 0) {
                countdownClock.innerHTML = "<h4>PRIVATE SALE CONCLUDED</h4>";
                return;
            }
            
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            document.getElementById('cd-hours').textContent = hours < 10 ? '0' + hours : hours;
            document.getElementById('cd-mins').textContent = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById('cd-secs').textContent = seconds < 10 ? '0' + seconds : seconds;
        };
        
        setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // Interactive Search overlays
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearchBtn = document.getElementById('close-search');
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('open');
        document.getElementById('search-input-field').focus();
    });
    
    closeSearchBtn.addEventListener('click', () => {
        searchOverlay.classList.remove('open');
    });

    // Handle tag tags filter
    document.querySelectorAll('.search-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const query = tag.getAttribute('data-tag');
            searchOverlay.classList.remove('open');
            lenis.scrollTo('#trending', { offset: -80 });
            
            let filtered = PRODUCTS;
            if (query === 'trench') filtered = PRODUCTS.filter(p => p.id === 3);
            if (query === 'bag') filtered = PRODUCTS.filter(p => p.id === 5);
            if (query === 'loafers') filtered = PRODUCTS.filter(p => p.id === 6);
            if (query === 'earrings') filtered = PRODUCTS.filter(p => p.id === 7 || p.id === 8);
            
            renderProducts(filtered);
        });
    });

    // Mobile Navigation burger actions
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    
    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });
    
    closeMobileMenu.addEventListener('click', () => {
        hamburgerBtn.classList.remove('open');
        mobileMenu.classList.remove('open');
    });

    // Newsletter Submission simulated feedback
    const newsForm = document.getElementById('newsletter-form');
    const newsFeedback = document.getElementById('newsletter-feedback');
    
    if (newsForm) {
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsForm.querySelector('.newsletter-input-group').style.display = 'none';
            newsFeedback.classList.add('show');
            
            gsap.from(newsFeedback, {
                opacity: 0,
                y: 10,
                duration: 0.8,
                ease: 'power3.out'
            });
        });
    }

    // Checkout redirect (Mock alert)
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert("Redirecting to AURA Secure VIP SSL Payment gateway...\nSecure payment channel fully integrated.");
        });
    }

});
