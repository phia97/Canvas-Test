const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

// fill rect()
ctx.fillStyle = 'red';
ctx.fillRect(20, 20, 150, 100);
ctx.fillStyle = 'blue';
ctx.fillRect(50, 20, 150, 100);
ctx.fillStyle = 'orange';
ctx.fillRect(80, 20, 150, 100);
ctx.fillStyle = 'lime';
ctx.fillRect(100, 20, 150, 100);
ctx.fillStyle = 'teal'
ctx.fillRect(20, 120, 150, 100);
ctx.fillStyle = 'magenta'
ctx.fillRect(50, 120, 150, 100);
ctx.fillStyle = 'pink'
ctx.fillRect(80, 120, 150, 100);
ctx.fillStyle = 'violet';
ctx.fillRect(100, 120, 150, 100);

// strokeRect()
ctx.lineWidth = 5;
ctx.strokeStyle = 'yellow';
ctx.strokeRect(100, 200, 150, 100);

ctx.lineWidth = 10;
ctx.strokeStyle = 'cyan';
ctx.strokeRect(200, 200, 400, 300);

// clearRect()
ctx.clearRect(25, 25, 140, 70);
ctx.clearRect(110, 130, 140, 70);

// Paths

ctx.beginPath();
ctx.strokeStyle = 'white'
ctx.moveTo(200, 200);
ctx.lineTo(250, 50);
ctx.lineTo(250, 300);
ctx.closePath();
ctx.stroke();

ctx.beginPath();
ctx.arc(400, 300, 150, 0, Math.PI * 2);
ctx.fillStyle = 'cyan'
ctx.fill();

ctx.moveTo(300, 400);
ctx.arc(300, 400, 200, 0, Math.PI, true);
ctx.fillStyle = 'purple'
ctx.fill();

ctx.beginPath();
ctx.moveTo(100, 300);
ctx.lineTo(350, 150);
ctx.lineTo(250, 300);
ctx.fillStyle = 'green';
ctx.fill();

// Arc (circles)
ctx.beginPath();

ctx.arc(150, 150, 50, 0, Math.PI * 2);
ctx.stroke();

