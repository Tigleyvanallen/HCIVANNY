// -------------------------------------------------------------
// 1. Smooth Sliding Navigation & Theme Trigger
// -------------------------------------------------------------
document.querySelectorAll('header a, nav a, .btn-group a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId && targetId.startsWith('#') && targetId.length > 1) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                if (targetId === '#about' || targetId === '#tech-stack' || targetId === '#talents' || targetId === '#contact') {
                    document.body.classList.remove('light-mode');
                } else if (['#projects', '#journey', '#tetris-section'].includes(targetId)) {
                    document.body.classList.add('light-mode');
                }

                const headerHeight = document.querySelector('header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const startPosition = window.pageYOffset;
                const targetPosition = elementPosition + startPosition - headerHeight;
                const distance = targetPosition - startPosition;
                const duration = 800; 
                let startTime = null;

                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const progress = Math.min(timeElapsed / duration, 1);
                    const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

                    window.scrollTo(0, startPosition + distance * ease(progress));

                    if (timeElapsed < duration) {
                        requestAnimationFrame(animation);
                    }
                }

                requestAnimationFrame(animation);
            }
        }
    });
});

// -------------------------------------------------------------
// 2. Robust Two-Way Scroll Theme Controller (Black -> White -> Black)
// -------------------------------------------------------------
const projectsSection = document.getElementById('projects');
const contactSection = document.getElementById('contact');
const bodyElement = document.body;

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight / 2;
    const projectsTop = projectsSection.offsetTop;
    const contactTop = contactSection.offsetTop;

    if (scrollPos >= projectsTop && scrollPos < contactTop) {
        bodyElement.classList.add('light-mode');
    } else {
        bodyElement.classList.remove('light-mode');
    }
});

// -------------------------------------------------------------
// 3. Smooth Delayed Mouse Follower Sparking Circle Effect
// -------------------------------------------------------------
const mouseGlow = document.getElementById('mouseGlow');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    if (mouseGlow) {
        mouseGlow.style.left = `${glowX}px`;
        mouseGlow.style.top = `${glowY}px`;
    }

    requestAnimationFrame(animateGlow);
}

animateGlow();

// -------------------------------------------------------------
// 4. Blurry Particle Background with Delayed Mouse Attraction
// -------------------------------------------------------------
const pCanvas = document.getElementById('particleCanvas');
if (pCanvas) {
    const pCtx = pCanvas.getContext('2d');
    let pWidth = pCanvas.width = window.innerWidth;
    let pHeight = pCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        pWidth = pCanvas.width = window.innerWidth;
        pHeight = pCanvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * pWidth,
            y: Math.random() * pHeight,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            radius: Math.random() * 25 + 10,
            alpha: Math.random() * 0.4 + 0.1
        });
    }

    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    function animateParticles() {
        pCtx.clearRect(0, 0, pWidth, pHeight);

        targetMouseX += (mouseX - targetMouseX) * 0.05;
        targetMouseY += (mouseY - targetMouseY) * 0.05;

        const isLight = document.body.classList.contains('light-mode');
        const particleColor = isLight ? 'rgba(0, 0, 0, ' : 'rgba(255, 255, 255, ';

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            const dx = targetMouseX - p.x;
            const dy = targetMouseY - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 250) {
                p.x += dx * 0.01;
                p.y += dy * 0.01;
            }

            if (p.x < -50) p.x = pWidth + 50;
            if (p.x > pWidth + 50) p.x = -50;
            if (p.y < -50) p.y = pHeight + 50;
            if (p.y > pHeight + 50) p.y = -50;

            pCtx.beginPath();
            pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            pCtx.fillStyle = particleColor + p.alpha + ')';
            pCtx.fill();
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

// -------------------------------------------------------------
// 5. Contact Form Submission Handling
// -------------------------------------------------------------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Message sent successfully!');
        contactForm.reset();
    });
}

// -------------------------------------------------------------
// 6. Large Taller Tetris Game Logic (Scale 35, Height 18)
// -------------------------------------------------------------
const canvas = document.getElementById('tetris');
if (canvas) {
    const context = canvas.getContext('2d');
    context.scale(35, 35); 

    const arena = createMatrix(10, 18); 

    const player = {
        pos: {x: 0, y: 0},
        matrix: null,
        score: 0,
        lines: 0,
    };

    let isPlaying = false;
    let isPaused = false;
    let hasModified = false;

    const COLORS = [
        null,
        '#ffffff', 
        '#a1a1a1', 
        '#555555', 
        '#d4d4d4', 
        '#ffffff', 
        '#888888', 
        '#333333'  
    ];

    function createMatrix(w, h) {
        const matrix = [];
        while (h--) {
            matrix.push(new Array(w).fill(0));
        }
        return matrix;
    }

    function createPiece(type) {
        if (type === 'T') {
            return [
                [0, 1, 0],
                [1, 1, 1],
                [0, 0, 0],
            ];
        } else if (type === 'O') {
            return [
                [2, 2],
                [2, 2],
            ];
        } else if (type === 'L') {
            return [
                [0, 0, 3],
                [3, 3, 3],
                [0, 0, 0],
            ];
        } else if (type === 'J') {
            return [
                [4, 0, 0],
                [4, 4, 4],
                [0, 0, 0],
            ];
        } else if (type === 'I') {
            return [
                [0, 5, 0, 0],
                [0, 5, 0, 0],
                [0, 5, 0, 0],
                [0, 5, 0, 0],
            ];
        } else if (type === 'S') {
            return [
                [0, 6, 6],
                [6, 6, 0],
                [0, 0, 0],
            ];
        } else if (type === 'Z') {
            return [
                [7, 7, 0],
                [0, 7, 7],
                [0, 0, 0],
            ];
        }
    }

    function drawMatrix(matrix, offset) {
        matrix.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value !== 0) {
                    context.fillStyle = COLORS[value] || '#ffffff';
                    context.fillRect(x + offset.x, y + offset.y, 0.9, 0.9);

                    context.fillStyle = 'rgba(0, 0, 0, 0.25)';
                    context.fillRect(x + offset.x + 0.1, y + offset.y + 0.1, 0.7, 0.7);

                    context.lineWidth = 0.05;
                    context.strokeStyle = '#000000';
                    context.strokeRect(x + offset.x, y + offset.y, 0.9, 0.9);
                }
            });
        });
    }

    function draw() {
        const isLight = document.body.classList.contains('light-mode');
        context.fillStyle = isLight ? '#f3f3f3' : '#000000';
        context.fillRect(0, 0, canvas.width / 35, canvas.height / 35);

        drawMatrix(arena, {x: 0, y: 0});
        if (player.matrix) {
            drawMatrix(player.matrix, player.pos);
        }

        if (isPaused) {
            context.fillStyle = 'rgba(0, 0, 0, 0.75)';
            context.fillRect(0, 0, canvas.width / 35, canvas.height / 35);
            context.fillStyle = '#ffffff';
            context.font = '1px sans-serif';
            context.textAlign = 'center';
            context.fillText('PAUSED', (canvas.width / 35) / 2, (canvas.height / 35) / 2);
        }
    }

    function merge(arena, player) {
        player.matrix.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value !== 0) {
                    arena[y + player.pos.y][x + player.pos.x] = value;
                }
            });
        });
    }

    function rotate(matrix, dir) {
        for (let y = 0; y < matrix.length; ++y) {
            for (let x = 0; x < y; ++x) {
                [matrix[x][y], matrix[y][x]] = [matrix[y][x], matrix[x][y]];
            }
        }
        if (dir > 0) {
            matrix.forEach(row => row.reverse());
        } else {
            matrix.reverse();
        }
    }

    function playerDrop() {
        if (!isPlaying || isPaused) return;
        player.pos.y++;
        if (collide(arena, player)) {
            player.pos.y--;
            merge(arena, player);
            playerReset();
            arenaSweep();
            updateScore();
        }
        dropCounter = 0;
    }

    function playerHardDrop() {
        if (!isPlaying || isPaused) return;
        while (!collide(arena, player)) {
            player.pos.y++;
        }
        player.pos.y--;
        merge(arena, player);
        playerReset();
        arenaSweep();
        updateScore();
        dropCounter = 0;
    }

    function playerMove(dir) {
        if (!isPlaying || isPaused) return;
        player.pos.x += dir;
        if (collide(arena, player)) {
            player.pos.x -= dir;
        }
    }

    function playerReset() {
        const pieces = 'TJLOSZI';
        player.matrix = createPiece(pieces[(pieces.length * Math.random()) | 0]);
        player.pos.y = 0;
        player.pos.x = ((arena[0].length / 2) | 0) - ((player.matrix[0].length / 2) | 0);
        hasModified = false;
        if (collide(arena, player)) {
            arena.forEach(row => row.fill(0));
            player.score = 0;
            player.lines = 0;
            updateScore();
            exitGame();
            alert('Game Over! Press Start Game to play again.');
        }
    }

    function modifyBlock() {
        if (!isPlaying || isPaused || hasModified) return;
        const pieces = 'TJLOSZI';
        const randomPieceType = pieces[(pieces.length * Math.random()) | 0];
        const newMatrix = createPiece(randomPieceType);
        
        const oldMatrix = player.matrix;
        player.matrix = newMatrix;
        
        if (collide(arena, player)) {
            player.matrix = oldMatrix;
        } else {
            hasModified = true;
        }
    }

    function playerRotate(dir) {
        if (!isPlaying || isPaused) return;
        const posX = player.pos.x;
        let offset = 1;
        rotate(player.matrix, dir);
        while (collide(arena, player)) {
            player.pos.x += offset;
            offset = -(offset + (offset > 0 ? 1 : -1));
            if (offset > player.matrix[0].length) {
                rotate(player.matrix, -dir);
                player.pos.x = posX;
                return;
            }
        }
    }

    function collide(arena, player) {
        const [m, o] = [player.matrix, player.pos];
        for (let y = 0; y < m.length; ++y) {
            for (let x = 0; x < m[y].length; ++x) {
                if (m[y][x] !== 0 && (arena[y + o.y] && arena[y + o.y][x + o.x]) !== 0) {
                    return true;
                }
            }
        }
        return false;
    }

    function arenaSweep() {
        let rowCount = 1;
        outer: for (let y = arena.length - 1; y > 0; --y) {
            for (let x = 0; x < arena[y].length; ++x) {
                if (arena[y][x] === 0) {
                    continue outer;
                }
            }
            const row = arena.splice(y, 1)[0].fill(0);
            arena.unshift(row);
            ++y;
            player.score += rowCount * 10;
            player.lines += 1;
            rowCount *= 2;
        }
    }

    function updateScore() {
        const scoreEl = document.getElementById('tetrisScore');
        const linesEl = document.getElementById('tetrisLines');
        if (scoreEl) scoreEl.innerText = player.score;
        if (linesEl) linesEl.innerText = player.lines;
    }

    let dropCounter = 0;
    let dropInterval = 1000;
    let lastTime = 0;

    function update(time = 0) {
        const deltaTime = time - lastTime;
        lastTime = time;
        if (isPlaying && !isPaused) {
            dropCounter += deltaTime;
            if (dropCounter > dropInterval) {
                playerDrop();
            }
        }
        draw();
        requestAnimationFrame(update);
    }

    document.addEventListener('keydown', event => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' ', 'z', 'Z'].includes(event.key)) {
            event.preventDefault();
        }

        if (!isPlaying || isPaused) return;
        
        if (event.key === 'ArrowLeft') {
            playerMove(-1);
        } else if (event.key === 'ArrowRight') {
            playerMove(1);
        } else if (event.key === 'ArrowDown') {
            playerDrop();
        } else if (event.key === 'ArrowUp') {
            playerRotate(1);
        } else if (event.key === ' ') {
            playerHardDrop();
        } else if (event.key === 'z' || event.key === 'Z') {
            modifyBlock();
        }
    });

    const startBtn = document.getElementById('tetrisStartBtn');
    const pauseBtn = document.getElementById('tetrisPauseBtn');
    const exitBtn = document.getElementById('tetrisExitBtn');
    const statusLabel = document.getElementById('gameStatusLabel');

    function startGame() {
        arena.forEach(row => row.fill(0));
        player.score = 0;
        player.lines = 0;
        updateScore();
        playerReset();
        dropInterval = 1000;
        isPlaying = true;
        isPaused = false;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
        pauseBtn.innerText = 'Pause Game';
        exitBtn.style.display = 'block';
        if (statusLabel) {
            statusLabel.innerText = 'Playing';
            statusLabel.style.color = '#38bdf8';
        }
    }

    function togglePause() {
        if (!isPlaying) return;
        isPaused = !isPaused;
        pauseBtn.innerText = isPaused ? 'Resume Game' : 'Pause Game';
        if (statusLabel) {
            statusLabel.innerText = isPaused ? 'Paused' : 'Playing';
            statusLabel.style.color = isPaused ? '#facc15' : '#38bdf8';
        }
    }

    function exitGame() {
        isPlaying = false;
        isPaused = false;
        arena.forEach(row => row.fill(0));
        draw();
        startBtn.style.display = 'block';
        pauseBtn.style.display = 'none';
        exitBtn.style.display = 'none';
        if (statusLabel) {
            statusLabel.innerText = 'Ready';
            statusLabel.style.color = '#22c55e';
        }
    }

    if (startBtn) startBtn.addEventListener('click', () => { startGame(); startBtn.blur(); });
    if (pauseBtn) pauseBtn.addEventListener('click', () => { togglePause(); pauseBtn.blur(); });
    if (exitBtn) exitBtn.addEventListener('click', () => { exitGame(); exitBtn.blur(); });

    update();
}