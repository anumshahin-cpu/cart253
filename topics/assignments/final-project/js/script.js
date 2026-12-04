/**
 * Song of the Stars
 * Anum Shahin
 * 
 * An RPG based on the lore of the kpop band Tomorrow x Together.
 * Move around with the keys, find the members, and then collect the star.
 * 
 */

"use strict";
let visible = false

// yeonjun sprites
let yeonjunSpriteSheet;
let yeonjunSprites = [];

// taehyun sprites
let taehyunSpriteSheet;
let taehyunSprites = [];

// beomgyu sprites
let beomgyuSpriteSheet;
let beomgyuSprites = [];

// huening kai sprites
let hueningkaiSpriteSheet;
let hueningkaiSprites = [];

// soobin sprites
let soobinSpriteSheet;
let soobinSprites = [];

// movement? even though i already have it?
let directionYJ = 0;
let stepYJ = 0;

let directionTH = 0;
let stepTH = 0;

let directionBG = 0;
let stepBG = 0;

let directionHNK = 0;
let stepHNK = 0;

let directionSB = 0;
let stepSB = 0;

// let x1, y1;
let speed = 2;
let frameDelay = 6;


// tile size to determine how movement works

const tileSize = 32;

// world dimensions
const rows = 22;
const columns = 22;

const backgroundColour = "#203244";

let backgroundMusic = undefined


// the player
const yeonjun = {
    // position and size
    x: 0,
    y: 0,
    size: tileSize,
    // colour 
    fill: "#cbe0f3",
    visible: true,
};

// taehyun
const taehyun = {
    // position and size
    x: 32 * 5,
    y: 32 * 4,
    size: tileSize,
    // colour
    fill: "#146481",
    visible: true,

}

// beomgyu
const beomgyu = {
    // position and size
    x: 32 * 18,
    y: 32 * 9,
    size: tileSize,
    // colour
    fill: "#689ac0",
    visible: false,
}

// huening kai
const hueningkai = {
    //position and size
    x: 32 * 2,
    y: 32 * 15,
    size: tileSize,
    // colour
    fill: "#d4eaf6",
    visible: false,
}

// soobin
const soobin = {
    // position and size
    x: 32 * 11,
    y: 32 * 10,
    size: tileSize,
    // colour
    fill: "#303c44",
    visible: false,
}

// the star
const star = {
    // position and size
    x: 32 * 11,
    y: 32 * 20,
    size: tileSize,
    //colour
    fill: "#f8e72e",
    visible: false,
}

// text for after the star is found
const dialog = [
    "This story is about five boys and a star.",
    "The boys and the star made a promise.",
    "They promised to meet again even if they separated.",
    "The boys separated over time, and the star fell asleep.",
    "Several years passed, the boys had lost each other.",
    "When they met again, the star woke up.",
    "Now, they can be together again."
];

let dialogIndex = 0;

// dialog box
let box = {
    x: 32 * 0,
    y: 32 * 0,
    width: 32 * 22,
    height: 32 * 22,
    padding: 20,
    fontSize: 18,
    background: "#000000",
}


// adding a party system!

const party = [yeonjun]

// add sound
async function preload() {
    backgroundMusic = await loadSound("./assets/sounds/song-of-the-stars.wav");

    // loading spritesheets
    yeonjunSpriteSheet = await loadImage("./assets/images/yeonjun-spritesheet.png");
    taehyunSpriteSheet = await loadImage("./assets/images/taehyun-spritesheet.png");
    beomgyuSpriteSheet = await loadImage("./assets/images/beomgyu-spritesheet.png");
    hueningkaiSpriteSheet = await loadImage("./assets/images/hueningkai-spritesheet.png");
    soobinSpriteSheet = await loadImage("./assets/images/soobin-spritesheet.png");
}

/**
 * create canvas
*/
async function setup() {
    createCanvas(tileSize * columns, tileSize * rows);
    // play sound
    await preload();



    // experimenting with yeonjun first
    let w = int(yeonjunSpriteSheet.width / 10); //sprite width
    let h = int(yeonjunSpriteSheet.height / 2); // sprite height

    for (let j = 0; j < 2; j++) {
        yeonjunSprites[j] = [];
        for (let i = 0; i < 5; i++) {
            yeonjunSprites[j][i] = yeonjunSpriteSheet.get(i * w, j * h, w, h);
        }
    }


    // imageMode(CENTER);

}

/**
 * draw placeholder characters
*/
function draw() {
    background(backgroundColour);

    // the star

    if (star.visible) {
        push();
        noStroke();
        fill(star.fill);
        rect(star.x, star.y, tileSize);
        pop();
    }

    // yeonjun
    push();
    noStroke();
    fill(yeonjun.fill);
    rect(yeonjun.x, yeonjun.y, tileSize);
    pop();

    // taehyun
    push();
    noStroke();
    fill(taehyun.fill);
    rect(taehyun.x, taehyun.y, tileSize);
    pop();

    // beomgyu
    if (beomgyu.visible) {
        push();
        noStroke();
        fill(beomgyu.fill);
        rect(beomgyu.x, beomgyu.y, tileSize);
        pop();
    }

    // huening kai
    if (hueningkai.visible) {
        push();
        noStroke();
        fill(hueningkai.fill);
        rect(hueningkai.x, hueningkai.y, tileSize);
        pop();
    }

    // soobin
    if (soobin.visible) {
        push();
        noStroke();
        fill(soobin.fill);
        rect(soobin.x, soobin.y, tileSize);
        pop();
    }



    // // drawing yeonjun again but with sprites this time hopefully probably please work

    // if (directionYJ >= 0 && directionYJ <= 3) {
    //     rows = directionYJ;
    //     columns = stepYJ % 2;
    // } else if (directionYJ >= 4 && directionYJ <= 5) {
    //     rows = directionYJ - 1;
    //     columns = 3 + (stepYJ % 3);
    // }

    // image(yeonjunSprites[rows][columns], yeonjun.x, yeonjun.y);

    // if (frameCount % frameDelay === 0) {
    //     stepYJ = (stepYJ + 1) % 3;
    // }




    // add members to your party!
    if (dist(yeonjun.x, yeonjun.y, taehyun.x, taehyun.y) === 0) {
        party.unshift(taehyun);
        beomgyu.visible = true;
    }
    if (dist(yeonjun.x, yeonjun.y, beomgyu.x, beomgyu.y) === 0) {
        party.unshift(beomgyu);
        hueningkai.visible = true;
    }
    if (dist(yeonjun.x, yeonjun.y, hueningkai.x, hueningkai.y) === 0) {
        party.unshift(hueningkai);
        soobin.visible = true;
    }
    if (dist(yeonjun.x, yeonjun.y, soobin.x, soobin.y) === 0) {
        party.unshift(soobin);
        star.visible = true;
    }


    // overlap time!

    const overlap = dist(yeonjun.x, yeonjun.y, star.x, star.y) === 0;
    if (overlap) {
        showDialog();

    }






}


// respond to a keypress
function keyPressed(event) {
    // hit the spacebar to advance the dialog after you collect the star, but don't press space anytime before that!
    if (event.key === ' ') {
        if (dialogIndex < dialog.length - 1) {
            dialogIndex++;
        }
        return false;
    }

    // move the player
    //direction
    let move = {
        x: 0,
        y: 0
    };
    if (event.key === RIGHT_ARROW) {
        move.x = tileSize;
    }
    if (event.key === LEFT_ARROW) {
        move.x = -tileSize;
    }
    if (event.key === UP_ARROW) {
        move.y = -tileSize;
    }
    if (event.key === DOWN_ARROW) {
        move.y = tileSize;
    }

    if (move.x === 0 && move.y === 0) {
        return;
    }

    for (let i = 0; i < party.length; i++) {
        const partyMember = party[i];

        // last person
        if (i === party.length - 1) {
            // move with keyboard
            partyMember.x += move.x;
            partyMember.y += move.y;

        }
        else {
            partyMember.x = party[i + 1].x;
            partyMember.y = party[i + 1].y;
        }
    }


}

// click to play sound 
function mousePressed() {
    backgroundMusic.loop(true)
    backgroundMusic.play()
}


function showDialog() {
    // bg box
    push();
    fill(0);
    noStroke();
    rect(box.x, box.y, box.width, box.height);
    pop();

    // dialog
    push();
    fill(255);
    textSize(18);
    textAlign(CENTER, CENTER)
    text(dialog[dialogIndex], box.x + box.padding, box.y + box.padding, box.width - 2 * box.padding, box.height - 2 * box.padding);
    pop();

}

