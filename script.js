let move_speed = 3;
let gravity = 0.3; // starting gravity (slower start)
let maxGravity = 0.6; // max gravity

let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');

let bird_props = bird.getBoundingClientRect();
let background = document.querySelector('.background').getBoundingClientRect();

let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

let game_state = 'Start';
img.style.display = 'none';
message.classList.add('messageStyle');

let restartBtn, gameOverBox;

// FUNCTION TO SHOW GAME OVER BOX WITH RESTART BUTTON
function showGameOver() {
    // CREATE GAME OVER BOX (BIG, CENTERED)
    gameOverBox = document.createElement('div');
    gameOverBox.style.position = 'absolute';
    gameOverBox.style.top = '35%';  // slightly higher
    gameOverBox.style.left = '50%';
    gameOverBox.style.transform = 'translate(-50%, -50%)';
    gameOverBox.style.backgroundColor = 'white';
    gameOverBox.style.padding = '50px'; // bigger box
    gameOverBox.style.width = '350px';   // wider box
    gameOverBox.style.textAlign = 'center';
    gameOverBox.style.borderRadius = '15px';
    gameOverBox.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';

    // ADD GAME OVER MESSAGE
    let msg = document.createElement('div');
    msg.innerHTML = 'Game Over'.fontcolor('red');
    msg.style.marginBottom = '25px';
    msg.style.fontSize = '30px'; // big and clear
    msg.style.fontWeight = 'bold';
    gameOverBox.appendChild(msg);

    // CREATE RESTART BUTTON PROPORTIONAL TO BOX
    restartBtn = document.createElement('button');
    restartBtn.innerHTML = 'Restart';
    restartBtn.style.padding = '18px 35px'; // proportional size
    restartBtn.style.fontSize = '20px';
    restartBtn.style.cursor = 'pointer';
    restartBtn.style.borderRadius = '10px';
    restartBtn.style.backgroundColor = '#4CAF50';
    restartBtn.style.color = 'white';
    restartBtn.style.border = 'none';

    // CLICK EVENT TO RESTART GAME
    restartBtn.addEventListener('click', () => {
        gameOverBox.remove(); // remove box
        startGame();          // restart game
    });

    gameOverBox.appendChild(restartBtn);
    document.body.appendChild(gameOverBox);
}

// FUNCTION TO START OR RESTART THE GAME
function startGame() {
    // REMOVE EXISTING PIPES
    document.querySelectorAll('.pipe_sprite').forEach((e) => e.remove());

    img.style.display = 'block';
    bird.style.top = '40vh';
    bird_props = bird.getBoundingClientRect();

    game_state = 'Play';
    score_val.innerHTML = '0';
    score_title.innerHTML = 'Score : ';
    message.innerHTML = '';
    message.classList.remove('messageStyle');

    gravity = 0.3; // reset gravity
    play();
}

// START GAME ON ENTER (optional)
document.addEventListener('keydown', (e) => {
    if(e.key == 'Enter' && game_state != 'Play'){
        startGame();
    }
});

// MAIN GAME FUNCTION
function play() {
    // FUNCTION TO MOVE PIPES
    function move(){
        if(game_state != 'Play') return;

        let pipe_sprite = document.querySelectorAll('.pipe_sprite');
        pipe_sprite.forEach((element) => {
            let pipe_sprite_props = element.getBoundingClientRect();
            bird_props = bird.getBoundingClientRect();

            // REMOVE PIPE IF IT PASSED THE LEFT EDGE
            if(pipe_sprite_props.right <= 0){
                element.remove();
            } else {
                // COLLISION DETECTION
                if(bird_props.left < pipe_sprite_props.left + pipe_sprite_props.width &&
                   bird_props.left + bird_props.width > pipe_sprite_props.left &&
                   bird_props.top < pipe_sprite_props.top + pipe_sprite_props.height &&
                   bird_props.top + bird_props.height > pipe_sprite_props.top) {

                    game_state = 'End';
                    img.style.display = 'none';
                    showGameOver(); // SHOW GAME OVER BOX
                    return;

                } else {
                    // INCREASE SCORE WHEN PASSING PIPE
                    if(pipe_sprite_props.right < bird_props.left &&
                       pipe_sprite_props.right + move_speed >= bird_props.left &&
                       element.increase_score == '1'){
                        score_val.innerHTML = +score_val.innerHTML + 1;
                    }

                    element.style.left = pipe_sprite_props.left - move_speed + 'px';
                }
            }
        });
        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    // BIRD GRAVITY LOGIC
    let bird_dy = 0;
    function apply_gravity(){
        if(game_state != 'Play') return;

        // GRADUALLY INCREASE GRAVITY
        if(gravity < maxGravity){
            gravity += 0.0005; 
        }

        bird_dy += gravity;

        // FLY UP ON SPACE OR ARROW UP
        document.addEventListener('keydown', (e) => {
            if(e.key == 'ArrowUp' || e.key == ' '){
                img.src = 'bird-2.png';
                bird_dy = -7.6;
            }
        });

        document.addEventListener('keyup', (e) => {
            if(e.key == 'ArrowUp' || e.key == ' '){
                img.src = 'bird-1.png';
            }
        });

        // CHECK COLLISION WITH TOP OR BOTTOM
        if(bird_props.top <= 0 || bird_props.bottom >= background.bottom){
            game_state = 'End';
            img.style.display = 'none';
            showGameOver(); // SHOW GAME OVER BOX
            return;
        }

        bird.style.top = bird_props.top + bird_dy + 'px';
        bird_props = bird.getBoundingClientRect();
        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    // PIPE CREATION
    let pipe_separation = 0;
    let pipe_gap = 35;

    function create_pipe(){
        if(game_state != 'Play') return;

        if(pipe_separation > 115){
            pipe_separation = 0;

            let pipe_position = Math.floor(Math.random() * 43) + 8;

            let pipe_sprite_inv = document.createElement('div');
            pipe_sprite_inv.className = 'pipe_sprite';
            pipe_sprite_inv.style.top = pipe_position - 70 + 'vh';
            pipe_sprite_inv.style.left = '100vw';
            document.body.appendChild(pipe_sprite_inv);

            let pipe_sprite = document.createElement('div');
            pipe_sprite.className = 'pipe_sprite';
            pipe_sprite.style.top = pipe_position + pipe_gap + 'vh';
            pipe_sprite.style.left = '100vw';
            pipe_sprite.increase_score = '1';
            document.body.appendChild(pipe_sprite);
        }

        pipe_separation++;
        requestAnimationFrame(create_pipe);
    }
    requestAnimationFrame(create_pipe);
}



