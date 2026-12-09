let THREE, gsap, ScrollTrigger, Lenis;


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
  window.addEventListener('scroll', updateActiveNav, {passive:true});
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

  /* ---------- Typing effect for role line ---------- */
  var roleText = document.getElementById('roleText');
  var roles = ['Software Developer', 'AI/ML Engineer', 'Generative AI Developer', 'Agentic AI Developer'];
  if(reduceMotion){
    roleText.textContent = roles.join(' · ');
  } else {
    var ri = 0, ci = 0, deleting = false;
    function tick(){
      var word = roles[ri];
      if(!deleting){
        ci++;
        roleText.textContent = word.slice(0, ci);
        if(ci === word.length){ deleting = true; setTimeout(tick, 1400); return; }
      } else {
        ci--;
        roleText.textContent = word.slice(0, ci);
        if(ci === 0){ deleting = false; ri = (ri + 1) % roles.length; }
      }
      setTimeout(tick, deleting ? 45 : 85);
    }
    tick();
  }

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

  /* ---------- Contact form (frontend-only) ---------- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      status.textContent = 'Please fill in every field with a valid email address.';
      status.className = 'form-status is-visible';
      return;
    }
    status.textContent = 'Message ready to send — connect a backend or email service to deliver it automatically. For now, feel free to email directly.';
    status.className = 'form-status is-visible ok';
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById('footerYear').textContent = new Date().getFullYear();

  /* ---------- Hero graph pulse (respects reduced motion) ---------- */
  if(!reduceMotion){
    var pulseGroup = document.getElementById('pulseGroup');
    if(pulseGroup){
      var circles = pulseGroup.querySelectorAll('circle');
      circles.forEach(function(c, i){
        c.style.animation = 'pulseNode 2.6s ease-in-out ' + (i * .25) + 's infinite';
      });
      var styleTag = document.createElement('style');
      styleTag.textContent = '@keyframes pulseNode{0%,100%{opacity:.75;}50%{opacity:1;}}';
      document.head.appendChild(styleTag);
    }
  }
})();

/* ---------- Three.js centerpiece, particles, and scroll choreography ---------- */
let portfolioLenis = null;
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const reducedMotion = motionQuery.matches;
const compactViewport = window.matchMedia('(max-width: 767px)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const canvas = document.getElementById('webgl-canvas');
let renderer, scene, camera, centerpiece, parallaxGroup, knotShell, particleLayers = [], pointerX = 0, pointerY = 0;

function bootThreeExperience() {
  if (!canvas || !window.WebGLRenderingContext) return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !compactViewport, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, .1, 100);
    camera.position.set(0, 0, 6.4);
    scene.add(new THREE.AmbientLight(0x8da1ff, 1.45));
    const keyLight = new THREE.DirectionalLight(0xffe4ce, 3.1);
    keyLight.position.set(3, 4, 6); scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x7c6cff, 14, 18, 2);
    rimLight.position.set(-4, 1, -2); scene.add(rimLight);
    const accentLight = new THREE.PointLight(0x35d8e8, 8, 16, 2);
    accentLight.position.set(4, -3, 2); scene.add(accentLight);

    centerpiece = new THREE.Group();
    const knotGeometry = new THREE.TorusKnotGeometry(1.05, .31, 180, 18, 2, 3);
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x7773ff, metalness: .52, roughness: .19, transmission: .18, thickness: .7, clearcoat: 1, clearcoatRoughness: .12, emissive: 0x160f42, emissiveIntensity: .5 });
    knotShell = new THREE.Mesh(knotGeometry, glass);
    centerpiece.add(knotShell);
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(knotGeometry, 24), new THREE.LineBasicMaterial({ color: 0x9eebff, transparent: true, opacity: .42 }));
    wire.scale.setScalar(1.006); centerpiece.add(wire);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.38, 1), new THREE.MeshStandardMaterial({ color: 0x121729, metalness: .82, roughness: .2, emissive: 0x4432d5, emissiveIntensity: .85, wireframe: true }));
    centerpiece.add(core);
    parallaxGroup = new THREE.Group();
    parallaxGroup.add(centerpiece);
    scene.add(parallaxGroup);

    const layers = compactViewport ? [
      { count: 200, size: .036, opacity: .36, depth: 18 },
      { count: 100, size: .018, opacity: .22, depth: 26 }
    ] : [
      { count: 620, size: .035, opacity: .43, depth: 20 },
      { count: 380, size: .018, opacity: .24, depth: 30 }
    ];
    layers.forEach(layer => {
      const positions = new Float32Array(layer.count * 3);
      for (let i = 0; i < layer.count; i++) {
        positions[i * 3] = (Math.random() - .5) * 19;
        positions[i * 3 + 1] = (Math.random() - .5) * 12;
        positions[i * 3 + 2] = -Math.random() * layer.depth + 2;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color: layer.size > .02 ? 0x8c8dff : 0xc6f6ff, size: layer.size, transparent: true, opacity: layer.opacity, depthWrite: false, sizeAttenuation: true }));
      particleLayers.push(points); scene.add(points);
    });

    const resize = () => {
      if (!renderer || !camera) return;
      const width = window.innerWidth, height = window.innerHeight;
      camera.aspect = width / height; camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    };
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', event => {
      pointerX = (event.clientX / window.innerWidth - .5) * 2;
      pointerY = (event.clientY / window.innerHeight - .5) * 2;
    }, { passive: true });

    const render = () => {
      if (!renderer) return;
      if (!reducedMotion) {
        parallaxGroup.rotation.x += (pointerY * .1 - parallaxGroup.rotation.x) * .025;
        parallaxGroup.rotation.y += (pointerX * .14 - parallaxGroup.rotation.y) * .025;
        rimLight.position.x += (-4 + pointerX * 1.4 - rimLight.position.x) * .025;
        rimLight.position.y += (1 - pointerY * 1.2 - rimLight.position.y) * .025;
        accentLight.position.x += (4 - pointerX * 1.2 - accentLight.position.x) * .025;
        accentLight.position.y += (-3 + pointerY * 1.1 - accentLight.position.y) * .025;
        particleLayers.forEach((layer, index) => {
          layer.rotation.y += (pointerX * .012 * (index + 1) - layer.rotation.y) * .012;
          layer.rotation.x += (-pointerY * .008 - layer.rotation.x) * .012;
        });
      }
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      gsap.ticker.add(render);
      const main = document.querySelector('main');
      const sections = ['home', 'about', 'skills', 'projects', 'contact'].map(id => document.getElementById(id)).filter(Boolean);
      if (main && sections.length) {
        const travel = gsap.timeline({ scrollTrigger: { trigger: main, start: 'top top', end: 'bottom bottom', scrub: 1.1, invalidateOnRefresh: true } });
        const pageTop = main.getBoundingClientRect().top + window.scrollY;
        const scrollSpan = Math.max(1, main.scrollHeight - window.innerHeight);
        const sectionProgress = sections.map(section => {
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          return Math.min(1, Math.max(0, (sectionTop + Math.min(window.innerHeight * .4, section.offsetHeight * .28) - pageTop) / scrollSpan));
        });
        const states = [
          { x: 0, y: 0, z: 6.4, rx: -.12, ry: .12, scale: 1 },
          { x: 2.4, y: .2, z: 7.2, rx: .25, ry: 1.15, scale: .82 },
          { x: -2, y: -.25, z: 6.2, rx: .7, ry: 2.1, scale: .74 },
          { x: 1.8, y: .15, z: 6.7, rx: 1.1, ry: 3.25, scale: .9 },
          { x: 0, y: -.1, z: 7, rx: 1.45, ry: 4.4, scale: .72 }
        ];
        states.forEach((state, index) => {
          const start = sectionProgress[Math.max(0, index - 1)];
          const end = index === 0 ? start : Math.max(start + .001, sectionProgress[index]);
          const duration = index === 0 ? 0 : end - start;
          if (index === 0) {
            gsap.set(camera.position, { x: state.x, y: state.y, z: state.z });
            gsap.set(centerpiece.rotation, { x: state.rx, y: state.ry });
            gsap.set(centerpiece.scale, { x: state.scale, y: state.scale, z: state.scale });
            return;
          }
          travel.to(camera.position, { x: state.x, y: state.y, z: state.z, duration, ease: 'none' }, start);
          travel.to(centerpiece.rotation, { x: state.rx, y: state.ry, duration, ease: 'none' }, start);
          travel.to(centerpiece.scale, { x: state.scale, y: state.scale, z: state.scale, duration, ease: 'none' }, start);
        });
      }
      document.querySelectorAll('section').forEach(section => {
        const targets = section.querySelectorAll('.section-head > *, .skill-chip, .project-card, .delta-feature');
        if (!targets.length) return;
        gsap.fromTo(targets, { autoAlpha: 0, y: 22 }, {
          autoAlpha: 1, y: 0, duration: .72, stagger: .055, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true }
        });
      });
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, duration: 1.05 });
      portfolioLenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      render();
    }
    requestAnimationFrame(() => canvas.classList.add('is-ready'));
  } catch (error) {
    console.warn('3D background unavailable; continuing with the CSS background.', error);
    canvas.hidden = true;
  }
}

/* Load optional visual libraries asynchronously so the portfolio content and controls work immediately. */
Promise.all([
  import('three'),
  import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm'),
  import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger/+esm'),
  import('https://cdn.jsdelivr.net/npm/lenis@1.1.20/+esm')
]).then(([threeModule, gsapModule, scrollModule, lenisModule]) => {
  THREE = threeModule;
  gsap = gsapModule.gsap || (gsapModule.default && gsapModule.default.gsap) || gsapModule.default;
  ScrollTrigger = scrollModule.ScrollTrigger || (scrollModule.default && scrollModule.default.ScrollTrigger) || scrollModule.default;
  Lenis = lenisModule.default || lenisModule.Lenis;
  if (!THREE || !gsap || !ScrollTrigger || !Lenis) throw new Error('A required animation module did not load.');
  gsap.registerPlugin(ScrollTrigger);
  bootThreeExperience();
}).catch(error => {
  console.warn('Optional 3D libraries could not be loaded; keeping the portfolio in its lightweight mode.', error);
  if (canvas) canvas.hidden = true;
});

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
