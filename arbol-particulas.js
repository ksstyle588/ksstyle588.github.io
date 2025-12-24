const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Crear estrellas de fondo
function createBackgroundStars() {
    const starsContainer = document.getElementById('stars');
    const numberOfStars = 100;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star-bg';
        
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        starsContainer.appendChild(star);
    }
}

createBackgroundStars();

class Particle {
    constructor(x, y, layer, isStar) {
        this.baseX = x;
        this.baseY = y;
        this.x = x;
        this.y = y;
        this.layer = layer;
        this.isStar = isStar;
        this.size = isStar ? Math.random() * 3 + 2 : Math.random() * 2 + 1;
        this.brightness = Math.random() * 0.5 + 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.orbitRadius = Math.random() * 15 + 5;
        this.pulseSpeed = Math.random() * 0.05 + 0.02;
        this.pulseOffset = Math.random() * Math.PI * 2;
    }

    update(time) {
        this.angle += this.rotationSpeed;
        this.x = this.baseX + Math.cos(this.angle) * this.orbitRadius;
        this.y = this.baseY + Math.sin(this.angle) * this.orbitRadius;
        this.brightness = 0.5 + Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.5;
    }

    draw(ctx) {
        const alpha = this.brightness;
        
        if (this.isStar) {
            this.drawStar(ctx, this.x, this.y, this.size, alpha);
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.shadowBlur = 15;
            ctx.shadowColor = `rgba(255, 255, 255, ${alpha})`;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    drawStar(ctx, x, y, size, alpha) {
        const spikes = 4;
        const outerRadius = size * 2;
        const innerRadius = size;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(this.angle);
        ctx.beginPath();

        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / spikes;
            const px = Math.cos(angle) * radius;
            const py = Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(px, py);
            } else {
                ctx.lineTo(px, py);
            }
        }

        ctx.closePath();
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.shadowBlur = 20;
        ctx.shadowColor = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
    }
}

const particles = [];
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

function createTreeShape() {
    particles.length = 0;
    
    const spirals = 3;
    const height = 450;
    const topY = centerY - height / 2 + 50;
    const particlesPerSpiral = 80;

    for (let spiral = 0; spiral < spirals; spiral++) {
        const spiralOffset = (spiral / spirals) * Math.PI * 2;
        
        for (let i = 0; i < particlesPerSpiral; i++) {
            const progress = i / particlesPerSpiral;
            const y = topY + progress * height;
            
            const maxRadius = 200 * progress;
            
            const angle = spiralOffset + progress * Math.PI * 6;
            const radius = maxRadius;
            
            const x = centerX + Math.cos(angle) * radius;
            const isStar = i % 8 === 0;
            
            particles.push(new Particle(x, y, spiral, isStar));
        }
    }

    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 15;
        const x = centerX + Math.cos(angle) * radius;
        const y = topY - 20;
        particles.push(new Particle(x, y, 0, true));
    }
    
    particles.push(new Particle(centerX, topY - 20, 0, true));
}

createTreeShape();

let time = 0;

function animate() {
    ctx.fillStyle = 'rgba(0, 8, 20, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    time += 0.05;

    particles.forEach(particle => {
        particle.update(time);
        particle.draw(ctx);
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createTreeShape();
});

// Funcionalidad del sobre y la carta
const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const letterContainer = document.getElementById('letterContainer');
const closeBtn = document.getElementById('closeBtn');
const musicImageBtn = document.getElementById('musicImageBtn');
const music = document.getElementById('christmasMusic');

let isPlaying = false;

// Función para la capa de desvanecido inicial
function initFadeOverlay() {
    const fadeOverlay = document.getElementById('fadeOverlay');
    if (fadeOverlay) {
        setTimeout(() => {
            fadeOverlay.style.display = 'none';
        }, 2000);
    }
}

// Inicializar el desvanecido
initFadeOverlay();

envelopeWrapper.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
        letterContainer.classList.add('show');
        envelopeWrapper.style.display = 'none';
    }, 600);
});

closeBtn.addEventListener('click', () => {
    letterContainer.classList.remove('show');
    envelopeWrapper.style.display = 'block';
    envelope.classList.remove('open');
});

// Control de música con imagen
musicImageBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicImageBtn.classList.remove('playing');
        // Cambiar a imagen de pausa (opcional)
        // musicImageBtn.src = "https://cdn-icons-png.flaticon.com/512/16/16427.png";
    } else {
        music.play().catch(error => {
            console.log("Error al reproducir música:", error);
            // Si hay error de autoplay, mostramos mensaje
            musicImageBtn.nextElementSibling.textContent = "Da clic de nuevo para reproducir";
        });
        musicImageBtn.classList.add('playing');
        // Cambiar a imagen de reproducción (opcional)
        // musicImageBtn.src = "https://cdn-icons-png.flaticon.com/512/727/727245.png";
    }
    isPlaying = !isPlaying;
});

// Efectos al pasar el mouse sobre la imagen de música
musicImageBtn.addEventListener('mouseenter', () => {
    if (!isPlaying) {
        musicImageBtn.style.transform = 'scale(1.1) rotate(5deg)';
    }
});

musicImageBtn.addEventListener('mouseleave', () => {
    if (!isPlaying) {
        musicImageBtn.style.transform = 'scale(1) rotate(0deg)';
    }
});

// Controlar la música cuando se cierra la carta
closeBtn.addEventListener('click', () => {
    // Opcional: pausar música al cerrar la carta
    // if (isPlaying) {
    //     music.pause();
    //     musicImageBtn.classList.remove('playing');
    //     isPlaying = false;
    // }
});

// Pausar música cuando la página no está visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
        music.pause();
        // No cambiamos isPlaying para que al volver sepa que estaba reproduciendo
    } else if (!document.hidden && isPlaying) {
        // Opcional: reanudar automáticamente
        // music.play();
    }
});

// Control con teclado (opcional)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'KeyM') {
        e.preventDefault();
        musicImageBtn.click();
    }
    
    // Cerrar carta con Escape
    if (e.code === 'Escape' && letterContainer.classList.contains('show')) {
        closeBtn.click();
    }
});

// Inicializar estado de música
music.volume = 0.7; // Volumen al 70%

// Manejar errores de audio
music.addEventListener('error', (e) => {
    console.error("Error con el audio:", e);
    musicImageBtn.style.opacity = '0.5';
    musicImageBtn.style.cursor = 'not-allowed';
    musicImageBtn.nextElementSibling.textContent = "Error al cargar la música";
});

// Cuando la música termina (aunque loop debería evitar esto)
music.addEventListener('ended', () => {
    if (isPlaying) {
        isPlaying = false;
        musicImageBtn.classList.remove('playing');
    }
});