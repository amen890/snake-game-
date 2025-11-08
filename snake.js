    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const startBtn = document.getElementById("startBtn");
    const speedSelect = document.getElementById("speed");
    const scoreDisplay = document.getElementById("scoreDisplay");

    const box = 20;
    let snake, food, direction, score, game, gameSpeed;

    let highScore = localStorage.getItem("highScore") || 0;

    function initGame() {
      snake = [{ x: 200, y: 200 }];
      direction = "RIGHT";
      score = 0;
      food = {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box,
      };
      gameSpeed = parseInt(speedSelect.value);
      clearInterval(game);
      game = setInterval(drawGame, gameSpeed);
      updateScore();
    }

    function updateScore() {
      scoreDisplay.textContent = `Score: ${score} | High Score: ${highScore}`;
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
      if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
      if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
      if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    });

    function drawSnakePart(x, y, isHead = false) {
      ctx.beginPath();
      ctx.fillStyle = isHead ? "#00ff66" : "lime";
      ctx.roundRect(x, y, box, box, 6);
      ctx.fill();
    }

    function drawGame() {
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

     
      ctx.beginPath();
      ctx.fillStyle = "red";
      ctx.arc(food.x + box / 2, food.y + box / 2, box / 2 - 2, 0, Math.PI * 2);
      ctx.fill();

     
      let headX = snake[0].x;
      let headY = snake[0].y;
      if (direction === "UP") headY -= box;
      if (direction === "DOWN") headY += box;
      if (direction === "LEFT") headX -= box;
      if (direction === "RIGHT") headX += box;

      const newHead = { x: headX, y: headY };

    
      if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvas.width ||
        headY >= canvas.height ||
        snake.some((s) => s.x === headX && s.y === headY)
      ) {
        clearInterval(game);
        alert("💀 Game Over! Final Score: " + score);
        if (score > highScore) {
          highScore = score;
          localStorage.setItem("highScore", highScore);
        }
        updateScore();
        return;
      }

      snake.unshift(newHead);

    
      if (headX === food.x && headY === food.y) {
        score++;
        food = {
          x: Math.floor(Math.random() * (canvas.width / box)) * box,
          y: Math.floor(Math.random() * (canvas.height / box)) * box,
        };
      } else {
        snake.pop();
      }

      snake.forEach((segment, index) => {
        drawSnakePart(segment.x, segment.y, index === 0);
      });

      updateScore();
    }

    startBtn.addEventListener("click", initGame);