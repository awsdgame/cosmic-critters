const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

class Ship {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height - 60;
    this.radius = 20;
    this.speed = 5;
  }

  update() {
    if (keys["ArrowLeft"] || keys["a"]) this.x -= this.speed;
    if (keys["ArrowRight"] || keys["d"]) this.x += this.speed;
    if (keys["ArrowUp"] || keys["w"]) this.y -= this.speed;
    if (keys["ArrowDown"] || keys["s"]) this.y += this.speed;

    // boundaries
    this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
  }

  draw() {
    ctx.fillStyle = "cyan";
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - this.radius);
    ctx.lineTo(this.x - this.radius, this.y + this.radius);
    ctx.lineTo(this.x + this.radius, this.y + this.radius);
    ctx.closePath();
    ctx.fill();
  }
}

class Critter {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.radius = 15;
    this.speed = 2 + Math.random() * 2;
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height + this.radius) {
      this.reset();
    }
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.speed = 2 + Math.random() * 2;
  }

  draw() {
    ctx.fillStyle = "lime";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Hazard {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.radius = 20;
    this.speed = 3 + Math.random() * 2;
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height + this.radius) {
      this.reset();
    }
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.speed = 3 + Math.random() * 2;
  }

  draw() {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

let ship = new Ship();
let critters = Array.from({length: 5}, () => new Critter());
let hazards = Array.from({length: 3}, () => new Hazard());
let score = 0;

function resetGame() {
  ship = new Ship();
  critters.forEach(c => c.reset());
  hazards.forEach(h => h.reset());
  score = 0;
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ship.update();
  ship.draw();

  // critters
  for (let c of critters) {
    c.update();
    c.draw();

    let dx = ship.x - c.x;
    let dy = ship.y - c.y;
    if (Math.sqrt(dx*dx + dy*dy) < ship.radius + c.radius) {
      score += 10;
      c.reset();
    }
  }

  // hazards
  for (let h of hazards) {
    h.update();
    h.draw();

    let dx = ship.x - h.x;
    let dy = ship.y - h.y;
    if (Math.sqrt(dx*dx + dy*dy) < ship.radius + h.radius) {
      alert("Game Over! Score: " + score);
      resetGame();
    }
  }

  // score
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 30);

  requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();
