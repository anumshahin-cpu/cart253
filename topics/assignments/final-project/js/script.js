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

// sprite hitbox and walk speed yahoo
let settings = {
    scale: 2,
    walkSpeed: 2,
    yeonjunW: 22,
    yeonjunH: 29,
    hueningkaiW: 30,
    hueningkaiH: 27,
    soobinW: 18,
    soobinH: 29,
    taehyunW: 15,
    taehyunH: 26,
    beomgyuW: 20,
    beomgyuH: 26,
}

// animation time

let animation = {
    // sprite size
    // have to make them all the same so we're going bigger i guess
    frameW: 32,
    frameH: 30,
    frameCount: 9,
    framesPerStep: 10,
    current: 0,
    timer: 0,

}


// tile size to determine how movement works

const tileSize = 32;

// world dimensions
const rows = 24.7;
const columns = 32;

const backgroundColour = "#203244";

let backgroundMusic = undefined


// the player
const yeonjun = {
    // position
    x: 0,
    y: 0,
    size: tileSize,
    visible: true,
    dir: "down",
    sheet: undefined,
    moving: false,
    // sprites: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    //     right: undefined,
    // },
    // idle: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined, // forgot to add the right one but it doesn't make a huge difference
    // }
};

// taehyun
const taehyun = {
    // position and size
    x: 32 * 10,
    y: 32 * 4,
    size: tileSize,
    visible: true,
    dir: "left",
    moving: false,
    sheet: undefined,
    // sprites: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    //     right: undefined,
    // },
    // idle: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    // }

}

// beomgyu
const beomgyu = {
    // position and size
    x: 32 * 24,
    y: 32 * 9,
    size: tileSize,
    visible: false,
    dir: "left",
    moving: false,
    sheet: undefined,
    // sprites: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    //     right: undefined,
    // },
    // idle: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    // }
}

// huening kai
const hueningkai = {
    //position and size
    x: 32 * 2,
    y: 32 * 19,
    size: tileSize,
    visible: false,
    dir: "left",
    moving: false,
    sheet: undefined,
    // sprites: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    //     right: undefined,
    // },
    // idle: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    // }
}

// soobin
const soobin = {
    // position and size
    x: 32 * 16,
    y: 32 * 12,
    size: tileSize,
    visible: false,
    dir: "up",
    moving: false,
    sheet: undefined,
    // sprites: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    //     right: undefined,
    // },
    // idle: {
    //     down: undefined,
    //     up: undefined,
    //     left: undefined,
    // }
}

// the star
const star = {
    // position and size
    x: 32 * 16,
    y: 32 * 23,
    size: tileSize,
    //putting in the image
    image: undefined,
    visible: true,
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
    width: 32 * 32,
    height: 32 * 24.7,
    padding: 20,
    fontSize: 18,
    background: "#000000",
}


// adding a party system!

const party = [yeonjun]

// add sound
async function preload() {
    backgroundMusic = await loadSound("./assets/sounds/song-of-the-stars.wav");

}

/**
 * create canvas
*/
async function setup() {
    createCanvas(tileSize * columns, tileSize * rows);
    // play sound
    await preload();

    // preventing my pixel art from dying i guess
    noSmooth();
    star.image = loadImage("assets/images/star.png")


    // loading spritesheets
    yeonjun.sprites = await loadImage("./assets/images/yj-spritesheet.png");
    taehyun.sprites = await loadImage("./assets/images/th-spritesheet.png");
    beomgyu.sprites = await loadImage("./assets/images/bg-spritesheet.png");
    hueningkai.sprites = await loadImage("./assets/images/hnk-spritesheet.png");
    soobin.sprites = await loadImage("./assets/images/sb-spritesheet.png");

    // loading the star
    star.image = await loadImage("assets/images/star.png");




}

/**
 * draw placeholder characters
*/
function draw() {
    background(backgroundColour);

    //the star

    if (star.visible) {
        image(star.image, star.x, star.y, tileSize);
    }

    // yeonjun
    image(yeonjun.sprites, yeonjun.x, yeonjun.y, tileSize, settings.yeonjunW, settings.yeonjunH);

    // taehyun
    image(taehyun.sprites, taehyun.x, taehyun.y, tileSize, settings.taehyunW, settings.taehyunH);

    // beomgyu
    if (beomgyu.visible) {
        image(beomgyu.sprites, beomgyu.x, beomgyu.y, tileSize, settings.beomgyuW, settings.beomgyuH);
    }

    // huening kai
    if (hueningkai.visible) {
        image(hueningkai.sprites, hueningkai.x, hueningkai.y, tileSize, settings.hueningkaiW, settings.hueningkaiH);
    }

    // soobin
    if (soobin.visible) {
        image(soobin.sprites, soobin.x, soobin.y, tileSize, settings.soobinW, settings.soobinH);
    }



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

function isLoaded(img) {
    return img !== null && img !== undefined && img.width > 1;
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
function updateAnimation() {

    // updating all the members' animation
    if (!yeonjun.moving) {
        animation.current = 0;
        animation.timer = 0;

        return;
    }

    if (!taehyun.moving) {
        animation.current = 0;
        animation.timer = 0;

        return;
    }

    if (!beomgyu.moving) {
        animation.current = 0;
        animation.timer = 0;

        return;
    }

    if (!hueningkai.moving) {
        animation.current = 0;
        animation.timer = 0;

        return;
    }

    if (!soobin.moving) {
        animation.current = 0;
        animation.timer = 0;

        return;
    }

    animation.timer++;

    if (animation.timer >= animation.framesPerStep) {
        animation.timer = 0;

        animation.current = (animation.current + 1) % animation.frameCount;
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

