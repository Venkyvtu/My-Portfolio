let THREE, gsap, ScrollTrigger, Lenis;
document.documentElement.classList.add('js-enabled');


(function(){
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');
  navToggle.addEventListener('click', function(){
    var isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.innerHTML = isOpen ? "<i class='bx bx-x' aria-hidden=\"true\"></i>" : "<i class='bx bx-menu' aria-hidden=\"true\"></i>";
  });
  primaryNav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.innerHTML = "<i class='bx bx-menu' aria-hidden=\"true\"></i>";
    });
  });

  /* ---------- Smooth scroll with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var id = link.getAttribute('href');
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 64;
      if (portfolioLenis && !reduceMotion) portfolioLenis.scrollTo(target, { offset: -64 });
      else window.scrollTo({top: top, behavior: reduceMotion ? 'auto' : 'smooth'});
      history.pushState(null, '', id);
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = Array.prototype.slice.call(primaryNav.querySelectorAll('a'));
  var sections = navLinks.map(function(a){ return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  function updateActiveNav(){
    var scrollPos = window.pageYOffset + 110;
    var current = sections[0];
    sections.forEach(function(sec){ if(sec.offsetTop <= scrollPos) current = sec; });
    navLinks.forEach(function(a){ a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id); });
  }
  window.addEventListener('scroll', function(){
    updateActiveNav();
    document.querySelector('header').classList.toggle('is-scrolled', window.pageYOffset > 32);
  }, {passive:true});
  document.querySelector('header').classList.toggle('is-scrolled', window.pageYOffset > 32);
  updateActiveNav();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, {threshold:.15});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function(){
    backToTop.classList.toggle('is-visible', window.pageYOffset > 500);
  }, {passive:true});
  backToTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'});
  });

  /* ---------- Role line ---------- */
  var roleText = document.getElementById('roleText');
  roleText.textContent = 'Full Stack Developer | AI & ML Enthusiast';

  /* ---------- Animated stat counters ---------- */
  var statEls = document.querySelectorAll('.stat-num');
  function animateCount(el){
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if(reduceMotion){ el.textContent = target; return; }
    var start = 0, duration = 1200, startTime = null;
    function step(ts){
      if(!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      el.textContent = Math.floor(progress * (target - start) + start);
      if(progress < 1) requestAnimationFrame(step); else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var statIo = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ animateCount(entry.target); statIo.unobserve(entry.target); }
      });
    }, {threshold:.6});
    statEls.forEach(function(el){ statIo.observe(el); });
  } else {
    statEls.forEach(animateCount);
  }

  /* ---------- Project filtering ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var filterable = document.querySelectorAll('#projectsGrid .project-card, .delta-feature');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(b){ b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var filter = btn.getAttribute('data-filter');
      filterable.forEach(function(card){
        var cats = (card.getAttribute('data-category') || '').split(' ');
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Project detail modal ---------- */
  var projectData = {
    delta: {
      title: 'Delta — Autonomous Revenue Assurance Platform',
      tags: ['Python','LangGraph','Groq LLM','GPT-OSS-120B','Streamlit','Pandas','PyMuPDF','PaddleOCR','SQLite'],
      overview: 'An AI-powered Revenue Assurance Platform prototype built around the Order-to-Cash process, using a chain of LangGraph-orchestrated agents.',
      problem: 'Reconciling remittance advice against invoices, and routing disputes/refunds/leakage, is a manual, multi-step process that is easy to get wrong at scale.',
      solution: 'A LangGraph-orchestrated pipeline of specialised agents — Remittance, Cash Application, Dispute Resolution, Refund Analysis and Revenue Leakage — each handling one stage of the workflow, coordinated through a Streamlit interface.',
      features: [
        'Remittance Agent: LLM-based extraction of invoice numbers, ticket numbers, amounts and deductions, with fallback parsing and PDF/TXT support',
        'Cash Application Agent: deterministic, pandas-based matching against invoice data for automated cash-application decisions',
        'Dispute Resolution, Refund Analysis and Revenue Leakage agents extending the pipeline end-to-end',
        'LangGraph-based orchestration across the full agent chain'
      ],
      contribution: 'Designed the agent pipeline and orchestration flow, and implemented the extraction and matching logic for the core agents.',
      results: 'A working end-to-end prototype demonstrating automated remittance-to-resolution processing.',
      github: null, demo: null
    },
    ppe: {
      title: 'PPE Kit Detection Using Deep Learning',
      tags: ['YOLOv8','YOLOv8n','YOLOv8s','YOLOv8m','Faster R-CNN','ResNet50','OpenCV'],
      overview: 'A computer-vision project comparing multiple deep learning architectures for detecting personal protective equipment in images.',
      problem: 'Manually verifying PPE compliance from footage or images is slow and inconsistent.',
      solution: 'Trained and evaluated several YOLOv8 variants (n/s/m) alongside a Faster R-CNN model with a ResNet50 backbone, using OpenCV for image processing.',
      features: [
        'Multiple YOLOv8 variants benchmarked against Faster R-CNN + ResNet50',
        'OpenCV-based image preprocessing pipeline',
        'Model evaluation using standard object-detection metrics'
      ],
      contribution: 'Trained and evaluated each model variant and compared results across architectures.',
      results: 'YOLOv8m achieved approximately 0.864 mAP@0.5 in project evaluation, the strongest result among the variants tested.',
      github: null, demo: null
    },
    tts: {
      title: 'Text to Speech Converter',
      tags: ['Python','TensorFlow','NLP'],
      overview: 'A Text to Speech (TTS) converter that transforms written text into spoken words with a natural, human-like delivery.',
      problem: 'Turning arbitrary written text into clear, natural-sounding audio requires more than basic text-to-phoneme mapping.',
      solution: 'Applied NLP and deep learning techniques with TensorFlow to synthesize speech from input text.',
      features: ['Text-to-speech synthesis pipeline', 'Built with TensorFlow and core NLP techniques'],
      contribution: 'Built the conversion pipeline from text input through to synthesized audio output.',
      results: null,
      github: 'https://github.com/Venkyvtu/text-to-voice-converter', demo: null
    },
    banking: {
      title: 'Banking Application',
      tags: ['Java','JSP','MySQL'],
      overview: 'A comprehensive banking application for user registration, account management and transaction handling.',
      problem: 'Core banking operations need a secure, structured system for managing accounts and transactions.',
      solution: 'A Java/JSP web application backed by MySQL, covering registration, account management and transactions with secure data handling.',
      features: ['User registration and account management', 'Transaction handling', 'Secure data management with MySQL'],
      contribution: 'Implemented the application logic and database design using Java, JSP and MySQL.',
      results: null,
      github: 'https://github.com/Venkyvtu/banking_app', demo: null
    },
    worklog: {
      title: 'Employee Work Log',
      tags: ['Java','JSP','MySQL'],
      overview: 'A system to track employees\' work hours, tasks and productivity.',
      problem: 'Businesses need accurate, efficient record-keeping for employee time and task management.',
      solution: 'A Java/JSP application backed by MySQL for logging hours, tasks and productivity data.',
      features: ['Work hour tracking', 'Task logging', 'Productivity record-keeping'],
      contribution: 'Built the application using Java, JSP and MySQL.',
      results: null,
      github: null, demo: null
    },
    bone: {
      title: 'Bone Fracture Detection',
      tags: ['Python','TensorFlow','OpenCV'],
      overview: 'A machine learning system using a CNN to analyze medical images and detect bone fractures.',
      problem: 'Reading X-rays for fractures is time-intensive and benefits from an automated first pass.',
      solution: 'A CNN-based image classification model trained with TensorFlow and OpenCV for preprocessing, intended as a diagnostic aid.',
      features: ['CNN-based fracture classification', 'OpenCV image preprocessing'],
      contribution: 'Built and trained the CNN model and preprocessing pipeline.',
      results: null,
      github: 'https://github.com/Venkyvtu/ML-project-on-bone-facture', demo: null
    },
    objdet: {
      title: 'Object Detection',
      tags: ['Python','OpenCV','Computer Vision'],
      overview: 'A real-time object detection system for identifying and tracking objects in video feeds.',
      problem: 'Identifying and tracking multiple objects in a live video feed in real time.',
      solution: 'An OpenCV-based pipeline for real-time detection and tracking with image processing techniques.',
      features: ['Real-time detection in video feeds', 'Object tracking across frames'],
      contribution: 'Implemented the detection and tracking pipeline with OpenCV.',
      results: null,
      github: 'https://github.com/Venkyvtu/object-recognization', demo: null
    },
    finance: {
      title: 'Financial Management',
      tags: ['PHP','MySQL','JavaScript'],
      overview: 'A web application for tracking personal expenses, managing budgets and generating financial reports.',
      problem: 'Individuals need a simple way to track spending and see it summarised into a budget picture.',
      solution: 'A PHP/MySQL web app with JavaScript-driven interactivity for entering expenses and generating reports.',
      features: ['Expense tracking', 'Budget management', 'Financial reporting'],
      contribution: 'Built the application end-to-end with PHP, MySQL and JavaScript.',
      results: null,
      github: 'https://github.com/Venkyvtu/financial', demo: null
    }
  };

  var overlay = document.getElementById('modalOverlay');
  var modalTitle = document.getElementById('modalTitle');
  var modalTags = document.getElementById('modalTags');
  var modalBody = document.getElementById('modalBody');
  var modalActions = document.getElementById('modalActions');
  var modalClose = document.getElementById('modalClose');
  var lastFocused = null;

  function sectionHTML(label, content){
    if(!content) return '';
    return '<div class="modal-section"><h4>' + label + '</h4><p>' + content + '</p></div>';
  }
  function listHTML(label, items){
    if(!items || !items.length) return '';
    return '<div class="modal-section"><h4>' + label + '</h4><ul>' + items.map(function(i){return '<li>'+i+'</li>';}).join('') + '</ul></div>';
  }

  function openModal(key){
    var data = projectData[key];
    if(!data) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = data.title;
    modalTags.innerHTML = data.tags.map(function(t){ return '<span>'+t+'</span>'; }).join('');
    modalBody.innerHTML =
      sectionHTML('Overview', data.overview) +
      sectionHTML('Problem', data.problem) +
      sectionHTML('Solution', data.solution) +
      listHTML('Key features', data.features) +
      sectionHTML('My contribution', data.contribution) +
      sectionHTML('Results', data.results);
    var actions = '';
    if(data.github) actions += '<a href="'+data.github+'" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="bx bxl-github"></i> GitHub</a>';
    if(data.demo) actions += '<a href="'+data.demo+'" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="bx bx-play"></i> Live demo</a>';
    modalActions.innerHTML = actions;
    overlay.classList.add('is-open');
    document.body.classList.add('modal-lock');
    modalClose.focus();
  }
  function closeModal(){
    overlay.classList.remove('is-open');
    document.body.classList.remove('modal-lock');
    if(lastFocused) lastFocused.focus();
  }
  document.querySelectorAll('[data-modal-open]').forEach(function(btn){
    btn.addEventListener('click', function(){ openModal(btn.getAttribute('data-modal-open')); });
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    if(e.key === 'Tab' && overlay.classList.contains('is-open')){
      var focusables = overlay.querySelectorAll('button, a[href]');
      if(!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Footer year ---------- */
  document.getElementById('footerYear').textContent = new Date().getFullYear();

})();

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const reducedMotion = motionQuery.matches;

/* ---------- Cinematic intro (once per browser tab; skip and reduced-motion aware) ---------- */
const intro = document.getElementById('cinematicIntro');
const introSkip = document.getElementById('introSkip');
const introStorageKey = 'vb-portfolio-intro-seen-v1';
let introTimer;
function finishIntro() {
  if (!intro || intro.classList.contains('is-exiting')) return;
  clearTimeout(introTimer);
  intro.classList.add('is-exiting');
  try { sessionStorage.setItem(introStorageKey, '1'); } catch (_) {}
  window.setTimeout(() => intro.classList.add('is-hidden'), 1050);
}
let introAlreadySeen = false;
try { introAlreadySeen = sessionStorage.getItem(introStorageKey) === '1'; } catch (_) {}
if (intro && (introAlreadySeen || reducedMotion)) {
  intro.classList.add('is-hidden');
} else if (intro) {
  introTimer = window.setTimeout(finishIntro, 3300);
  introSkip.addEventListener('click', finishIntro);
}

/* ---------- Three.js centerpiece, particles, and scroll choreography ---------- */
let portfolioLenis = null;
const compactViewport = window.matchMedia('(max-width: 767px)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const canvas = document.getElementById('webgl-canvas');
let renderer, scene, camera, centerpiece, parallaxGroup, knotShell, particleLayers = [], pointerX = 0, pointerY = 0;
let frameId = 0, isCanvasVisible = true, animationClock = 0;

function bootThreeExperience() {
  if (!canvas || !window.WebGLRenderingContext) return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !compactViewport, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compactViewport ? 1.35 : 1.7));
    const bounds = canvas.getBoundingClientRect();
    renderer.setSize(Math.max(1, bounds.width), Math.max(1, bounds.height), false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, Math.max(1, bounds.width) / Math.max(1, bounds.height), .1, 100);
    camera.position.set(0, 0, 6.25);
    scene.add(new THREE.AmbientLight(0x90aaff, 1.1));
    const keyLight = new THREE.DirectionalLight(0xdbe6ff, 3.2);
    keyLight.position.set(3, 4, 6); scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x4e70ff, 18, 18, 2);
    rimLight.position.set(-4, 1, -2); scene.add(rimLight);
    const accentLight = new THREE.PointLight(0x35d5f2, 10, 16, 2);
    accentLight.position.set(4, -3, 2); scene.add(accentLight);

    centerpiece = new THREE.Group();
    const knotGeometry = new THREE.TorusKnotGeometry(1.03, .25, compactViewport ? 112 : 168, compactViewport ? 12 : 16, 2, 3);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x6179ff, metalness: .62, roughness: .2, transmission: .12, thickness: .6, clearcoat: 1, clearcoatRoughness: .13, emissive: 0x161c62, emissiveIntensity: .45 });
    knotShell = new THREE.Mesh(knotGeometry, glass);
    centerpiece.add(knotShell);
    const filamentGeometry = new THREE.TorusKnotGeometry(1.03, .012, compactViewport ? 92 : 140, 4, 2, 3);
    const filament = new THREE.Mesh(filamentGeometry, new THREE.MeshBasicMaterial({ color: 0x9deeff, transparent: true, opacity: .62 }));
    filament.scale.setScalar(1.018); centerpiece.add(filament);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.34, 1), new THREE.MeshStandardMaterial({ color: 0x111a34, metalness: .82, roughness: .18, emissive: 0x3449bb, emissiveIntensity: .72, wireframe: true }));
    centerpiece.add(core);
    parallaxGroup = new THREE.Group();
    parallaxGroup.position.set(.08, -.02, 0);
    parallaxGroup.add(centerpiece);
    scene.add(parallaxGroup);

    const layers = compactViewport ? [
      { count: 90, size: .025, opacity: .3, depth: 13 },
      { count: 55, size: .013, opacity: .18, depth: 18 }
    ] : [
      { count: 210, size: .026, opacity: .32, depth: 15 },
      { count: 145, size: .014, opacity: .2, depth: 21 }
    ];
    layers.forEach(layer => {
      const positions = new Float32Array(layer.count * 3);
      for (let i = 0; i < layer.count; i++) {
        positions[i * 3] = (Math.random() - .5) * 10;
        positions[i * 3 + 1] = (Math.random() - .5) * 7;
        positions[i * 3 + 2] = -Math.random() * layer.depth - 1;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color: layer.size > .02 ? 0x8c9dff : 0x98edff, size: layer.size, transparent: true, opacity: layer.opacity, depthWrite: false, sizeAttenuation: true }));
      particleLayers.push(points); scene.add(points);
    });

    const resize = () => {
      if (!renderer || !camera) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width), height = Math.max(1, rect.height);
      camera.aspect = width / height; camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compactViewport ? 1.35 : 1.7));
      renderer.setSize(width, height, false);
    };
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', event => {
      if (!finePointer || reducedMotion) return;
      pointerX = (event.clientX / window.innerWidth - .5) * 2;
      pointerY = (event.clientY / window.innerHeight - .5) * 2;
    }, { passive: true });

    const render = time => {
      if (!renderer || !isCanvasVisible || document.hidden) return;
      animationClock = time * .001;
      if (!reducedMotion) {
        centerpiece.rotation.y += .0035;
        centerpiece.rotation.z = Math.sin(animationClock * .25) * .08;
        parallaxGroup.rotation.x += (pointerY * .12 - parallaxGroup.rotation.x) * .025;
        parallaxGroup.rotation.y += (pointerX * .16 - parallaxGroup.rotation.y) * .025;
        parallaxGroup.position.y = -.02 + Math.sin(animationClock * .8) * .08;
        rimLight.position.x += (-4 + pointerX * 1.4 - rimLight.position.x) * .025;
        rimLight.position.y += (1 - pointerY * 1.2 - rimLight.position.y) * .025;
        accentLight.position.x += (4 - pointerX * 1.2 - accentLight.position.x) * .025;
        accentLight.position.y += (-3 + pointerY * 1.1 - accentLight.position.y) * .025;
        particleLayers.forEach((layer, index) => {
          layer.rotation.y += (pointerX * .012 * (index + 1) - layer.rotation.y) * .012;
          layer.rotation.x += (-pointerY * .008 - layer.rotation.x) * .012;
        });
      }
      renderer.render(scene, camera);
      if (!reducedMotion) frameId = requestAnimationFrame(render);
    };

    if (!reducedMotion && gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(camera.position, { z: 8.1 }, { z: 6.25, duration: 1.8, ease: 'power3.out' });
      gsap.fromTo(centerpiece.scale, { x: .72, y: .72, z: .72 }, { x: 1, y: 1, z: 1, duration: 1.65, ease: 'power3.out', delay: .1 });
      gsap.fromTo(centerpiece.rotation, { x: -.38, y: -.65 }, { x: -.1, y: .15, duration: 1.8, ease: 'power3.out' });
      document.querySelectorAll('.hero .eyebrow-row,.hero h1,.hero .role-line,.hero .hero-intro,.hero .hero-ctas,.hero .hero-socials').forEach((element, index) => {
        gsap.fromTo(element, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .72, delay: .28 + index * .11, ease: 'power2.out', clearProps: 'transform' });
      });
      const sectionsToReveal = document.querySelectorAll('section:not(.hero)');
      sectionsToReveal.forEach(section => {
        const heading = section.querySelector('.section-head');
        if (heading) gsap.fromTo(heading, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 78%', once: true } });
      });
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.hero-ctas .btn').forEach(button => {
          button.addEventListener('pointermove', event => {
            const rect = button.getBoundingClientRect();
            button.style.setProperty('--magnet-x', `${(event.clientX - rect.left - rect.width / 2) * .07}px`);
            button.style.setProperty('--magnet-y', `${(event.clientY - rect.top - rect.height / 2) * .1}px`);
          }, { passive: true });
          button.addEventListener('pointerleave', () => { button.style.setProperty('--magnet-x', '0px'); button.style.setProperty('--magnet-y', '0px'); });
        });
      }
    }
    if (!reducedMotion && Lenis && ScrollTrigger && gsap) {
      portfolioLenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, duration: 1.05 });
      portfolioLenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => portfolioLenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(frameId); }
      else if (isCanvasVisible) { frameId = requestAnimationFrame(render); }
    });
    if ('IntersectionObserver' in window) {
      const canvasObserver = new IntersectionObserver(entries => {
        isCanvasVisible = entries[0].isIntersecting;
        if (isCanvasVisible && !document.hidden) frameId = requestAnimationFrame(render);
        else cancelAnimationFrame(frameId);
      }, { threshold: 0.02 });
      canvasObserver.observe(canvas);
    } else {
      frameId = requestAnimationFrame(render);
    }
    requestAnimationFrame(() => canvas.classList.add('is-ready'));
  } catch (error) {
    console.info('3D centerpiece unavailable; keeping the CSS illustration visible.', error);
    if (renderer) renderer.dispose();
  }
}

/* Each visual dependency is optional. The static HTML/CSS works without any of them. */
const threePromise = import('three').then(module => { THREE = module; }).catch(error => { console.info('Three.js unavailable; using the CSS hero illustration.', error); });
const gsapPromise = Promise.all([
  import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm'),
  import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger/+esm')
]).then(([gsapModule, scrollModule]) => {
  gsap = gsapModule.gsap || (gsapModule.default && gsapModule.default.gsap) || gsapModule.default;
  ScrollTrigger = scrollModule.ScrollTrigger || (scrollModule.default && scrollModule.default.ScrollTrigger) || scrollModule.default;
}).catch(error => console.info('GSAP unavailable; native reveal and CSS animations remain active.', error));
const lenisPromise = import('https://cdn.jsdelivr.net/npm/lenis@1.1.20/+esm')
  .then(module => { Lenis = module.default || module.Lenis; })
  .catch(error => console.info('Lenis unavailable; native scrolling remains active.', error));
Promise.all([threePromise, gsapPromise, lenisPromise]).then(() => bootThreeExperience());

/* Cursor-follow perspective tilt for the portfolio portrait and project cards. */
if (finePointer && !reducedMotion) {
  document.querySelectorAll('.project-card, .about-photo-wrap').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty('--tilt-x', `${-y * 7}deg`);
      card.style.setProperty('--tilt-y', `${x * 8}deg`);
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}
