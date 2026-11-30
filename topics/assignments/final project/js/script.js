/**
 * Song of the Stars
 * Anum Shahin
 * 
 * An RPG based on the lore of the kpop band Tomorrow x Together.
 * Move around with the keys, find the members, and then collect the star.
 * 
 */

"use strict";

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

let x1, y1;
let speed = 2;
let frameDelay = 6;


// tile size to determine how movement works

const tileSize = 32;

// // make the other members invisible?
// let visible = false

// world dimensions
const rows = 22;
const columns = 22;

const backgroundColour = "#203244";

let backgroundMusic = undefined

// add character variables
let taehyun = undefined;
let beomgyu = undefined;
let hueningkai = undefined;
let soobin = undefined;

// the player
const yeonjun = {
    // position and size
    x: 0,
    y: 0,
    size: tileSize,
    // colour 
    fill: "#cbe0f3",
};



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

    // creating the members
    taehyun = createMember(32 * 5, 32 * 4, "#146481");
    beomgyu = createMember(32 * 18, 32 * 9, "#689ac0");
    hueningkai = createMember(32 * 2, 32 * 15, "#d4eaf6");
    soobin = createMember(32 * 9, 32 * 11, "#303c44");


    // // experimenting with yeonjun first
    // let w = int(yeonjunSpriteSheet.width / 10); //sprite width
    // let h = int(yeonjunSpriteSheet.height / 2); // sprite height

    // for (let j = 0; j < 2; j++) {
    //     yeonjunSprites[j] = [];
    //     for (let i = 0; i < 5; i++) {
    //         yeonjunSprites[j][i] = yeonjunSpriteSheet.get(i * w, j * h, w, h);
    //     }
    // }


    // imageMode(CENTER);

}


// okay let's try it as a function
function createMember(x, y, memberColour) {
    const member = {
        // position and size
        x: x,
        y: y,
        size: tileSize,
        // colours
        fill: memberColour,
    }

    return member
}
/**
 * draw placeholder characters
*/
function draw() {
    background(backgroundColour);

    // yeonjun
    push();
    noStroke();
    fill(yeonjun.fill);
    rect(yeonjun.x, yeonjun.y, tileSize);
    pop();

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


    // draw the characters

    drawMember(taehyun);
    drawMember(beomgyu);
    drawMember(hueningkai);
    drawMember(soobin);


    // add members to your party!
    if (dist(yeonjun.x, yeonjun.y, taehyun.x, taehyun.y) === 0) {
        party.unshift(taehyun);
    }
    if (dist(yeonjun.x, yeonjun.y, beomgyu.x, beomgyu.y) === 0) {
        party.unshift(beomgyu);
    }
    if (dist(yeonjun.x, yeonjun.y, hueningkai.x, hueningkai.y) === 0) {
        party.unshift(hueningkai);
    }
    if (dist(yeonjun.x, yeonjun.y, soobin.x, soobin.y) === 0) {
        party.unshift(soobin);
    }

    // add members to your party!
    // if (dist(yeonjun.x, yeonjun.y, member.x, member.y) === 0) {
    //     party.unshift(member);
    // }




}

function drawMember(_Member) {
    // draws all the members
    push();
    noStroke();
    fill(_Member.fill);
    rect(_Member.x, _Member.y, tileSize);
    pop();
}

// respond to a keypress
function keyPressed(event) {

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

// // make a collision
// function checkCollision(object1, object2) {

// }