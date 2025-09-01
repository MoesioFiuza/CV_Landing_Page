// Animações de entrada
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observa todos os elementos animáveis
    document.querySelectorAll('.expertise-card, .project-card, .contact-section').forEach(el => {
        observer.observe(el);
    });
}

// Animação de digitação para o título
function typewriterEffect() {
    const text = "Construindo o futuro através do código";
    const element = document.querySelector('.profile-text h1');
    if (!element) return;
    
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 1000);
}

// Parallax suave para elementos flutuantes
function initializeParallax() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        floatingCards.forEach((card, index) => {
            const speed = 0.5 + (index * 0.1);
            card.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });
}

// Contador animado para estatísticas
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        // Inicia quando elemento estiver visível
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Scroll suave para âncoras
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Efeito de estrela cadente aleatória
function createShootingStar() {
    const shootingStar = document.querySelector('.shooting-star');
    
    setInterval(() => {
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * (window.innerHeight * 0.3);
        
        shootingStar.style.left = startX + 'px';
        shootingStar.style.top = startY + 'px';
        shootingStar.style.animation = 'none';
        
        setTimeout(() => {
            shootingStar.style.animation = 'shootingStar 3s ease-in-out';
        }, 100);
    }, 8000);
}

// Função para criar efeito de órbita mais suave
function initializeOrbitalAnimation() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    // Adiciona delay escalonado para cada órbita
    floatingCards.forEach((card, index) => {
        const delay = index * 0.5; // 0.5s de delay entre cada órbita
        card.style.animationDelay = `${delay}s`;
        
        // Adiciona efeito de hover que pausa a animação
        card.addEventListener('mouseenter', () => {
            card.style.animationPlayState = 'paused';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.animationPlayState = 'running';
        });
    });
}

// Função para adicionar efeito de brilho nas órbitas
function addOrbitalGlow() {
    const stacksCenter = document.querySelector('.stacks-center');
    
    if (stacksCenter) {
        // Cria um efeito de brilho que se move
        const glowEffect = document.createElement('div');
        glowEffect.className = 'orbital-glow';
        glowEffect.style.cssText = `
            position: absolute;
            width: 300px;
            height: 300px;
            border: 2px solid rgba(102, 126, 234, 0.3);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: glowRotate 10s linear infinite;
            pointer-events: none;
        `;
        
        stacksCenter.appendChild(glowEffect);
    }
}

// Função para adicionar estrelas que seguem as órbitas
function addOrbitalStars() {
    const floatingElements = document.querySelector('.floating-elements');
    
    // Cria pequenas estrelas que orbitam junto
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.className = 'orbital-star';
        star.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: orbitStar 25s linear infinite;
            animation-delay: ${i * 0.5}s;
        `;
        
        floatingElements.appendChild(star);
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    typewriterEffect();
    initializeParallax();
    animateCounters();
    initializeSmoothScroll();
    createShootingStar();
    initializeOrbitalAnimation();
    addOrbitalGlow();
    addOrbitalStars();
    
    // Adiciona classes CSS para animações
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .expertise-card,
        .project-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .expertise-card.animate-in,
        .project-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }

        /* Profile Illustration */
        .profile-illustration {
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 500px;
        }

        .floating-elements {
            position: absolute;
            width: 100%;
            height: 100%;
        }

        .floating-card {
            position: absolute;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 15px;
            padding: 15px 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            color: white;
            font-weight: 600;
            width: 120px;
            justify-content: center;
        }

        /* Posicionamento das órbitas */
        .floating-card[data-tech="golang"] {
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: orbitGolang 20s linear infinite;
        }

        .floating-card[data-tech="python"] {
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: orbitPython 20s linear infinite;
        }

        .floating-card[data-tech="cpp"] {
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: orbitCpp 20s linear infinite;
        }

        .floating-card[data-tech="c"] {
            top: 50%;
            left: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: orbitC 20s linear infinite;
        }

        /* Animações de órbita */
        @keyframes orbitGolang {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) translateX(120px) rotate(0deg);
            }
            100% {
                transform: translate(-50%, -50%) rotate(360deg) translateX(120px) rotate(-360deg);
            }
        }

        @keyframes orbitPython {
            0% {
                transform: translate(-50%, -50%) rotate(90deg) translateX(120px) rotate(-90deg);
            }
            100% {
                transform: translate(-50%, -50%) rotate(450deg) translateX(120px) rotate(-450deg);
            }
        }

        @keyframes orbitCpp {
            0% {
                transform: translate(-50%, -50%) rotate(180deg) translateX(120px) rotate(-180deg);
            }
            100% {
                transform: translate(-50%, -50%) rotate(540deg) translateX(120px) rotate(-540deg);
            }
        }

        @keyframes orbitC {
            0% {
                transform: translate(-50%, -50%) rotate(270deg) translateX(120px) rotate(-270deg);
            }
            100% {
                transform: translate(-50%, -50%) rotate(630deg) translateX(120px) rotate(-630deg);
            }
        }

        /* Centro com "Stacks" */
        .stacks-center {
            width: 200px;
            height: 200px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: white;
            animation: pulse 4s ease-in-out infinite;
            position: relative;
            z-index: 2;
        }

        .stacks-text {
            font-weight: 700;
            font-size: 1.8rem;
            letter-spacing: 1px;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        /* Efeito de brilho nas cards flutuantes */
        .floating-card::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: linear-gradient(45deg, #667eea, #764ba2, #667eea);
            border-radius: 17px;
            z-index: -1;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .floating-card:hover::before {
            opacity: 1;
        }

        .floating-card:hover {
            transform: scale(1.1);
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        }

        /* Responsividade para as órbitas */
        @media (max-width: 768px) {
            .floating-card[data-tech="golang"],
            .floating-card[data-tech="python"],
            .floating-card[data-tech="cpp"],
            .floating-card[data-tech="c"] {
                animation-duration: 15s;
            }
            
            .stacks-center {
                width: 150px;
                height: 150px;
            }
            
            .stacks-text {
                font-size: 1.4rem;
            }
        }

        @keyframes glowRotate {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes orbitStar {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) translateX(80px) rotate(0deg);
                opacity: 0.3;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) rotate(360deg) translateX(80px) rotate(-360deg);
                opacity: 0.3;
            }
        }
        
        .orbital-glow {
            filter: blur(1px);
        }
        
        .orbital-star {
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
        }
    `;
    
    document.head.appendChild(style);
});