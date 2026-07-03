// ===============================
// LOVE QUEST ❤️
// Part 1
// ===============================

let current = 0;

// Chapter 1 Dialogue
const dialogues = [

    "Hi, my love. ❤️",

    "I made this little game especially for you.",

    "Thank you for always making me smile.",

    "Every day with you is my favorite day.",

    "You are the best thing that ever happened to me.",

    "Now I have a little question..."

];

// ===============================
// START GAME
// ===============================
function startGame(){

    document.getElementById("loading").style.display="none";

    document.getElementById("game").style.display="flex";

    const bgm=document.getElementById("bgm");

    if(bgm){

        bgm.volume=0.4;

        bgm.play().catch(()=>{});

    }

}

// ===============================
// LOGIN
// ===============================
function checkName(){

    let name=document.getElementById("playerName").value.trim().toLowerCase();

    if(name!=="kristine"){

        alert("❤️ Sorry, this game is only for Kristine.");

        return;

    }

    document.getElementById("login").style.display="none";

    document.getElementById("chapter").style.display="block";

}

// ===============================
// OPEN LETTER
// ===============================
function openLetter(){

    document.getElementById("letter").style.display="none";

    document.getElementById("story").style.display="block";

    document.getElementById("dialogue").innerHTML=dialogues[current];

}

// ===============================
// NEXT DIALOGUE
// ===============================
function nextDialogue(){

    current++;

    if(current<dialogues.length){

        document.getElementById("dialogue").innerHTML=dialogues[current];

    }else{

        document.getElementById("nextBtn").style.display="none";

        document.getElementById("choices").style.display="block";

    }

}

// ===============================
// YES
// ===============================
function yesAnswer(){

    document.getElementById("story").innerHTML=`

        <img src="images/carlos.png" id="character">

        <h2>❤️ Chapter 2 ❤️</h2>

        <h3>Our Story</h3>

        <p>

        I knew your answer would be YES. 🥰

        </p>

        <p>

        Thank you for choosing me every single day.

        </p>

        <p>

        Let's continue our love story...

        </p>

        <button onclick="chapter2()">

            Continue ➜

        </button>

    `;

}

// ===============================
// NO
// ===============================
function noAnswer(){

    alert("❌ Wrong answer!\n\nThe only correct answer is YES ❤️");

}

// ===============================
// CHAPTER 2
// ===============================
function chapter2(){

    document.getElementById("story").innerHTML=`

        <img src="images/carlos.png" id="character">

        <h2>🌹 Chapter 2 🌹</h2>

        <h3>The Beginning</h3>

        <p>

        Do you remember the first time we talked?

        </p>

        <p>

        I was nervous...

        but talking to you became the best decision of my life.

        </p>

        <p>

        Since then,

        every day has become more colorful.

        </p>

        <button onclick="chapter3()">

            Next ❤️

        </button>

    `;

}

// ===============================
// CHAPTER 3
// ===============================
function chapter3(){

    document.getElementById("story").innerHTML=`

        <img src="images/carlos.png" id="character">

        <h2>💖 Chapter 3 💖</h2>

        <h3>Thank You</h3>

        <p>

        Thank you for every smile.

        </p>

        <p>

        Thank you for every hug.

        </p>

        <p>

        Thank you for always believing in me.

        </p>

        <p>

        I hope this little game makes you smile.

        </p>

        <button onclick="chapter4()">

            Continue ❤️

        </button>

    `;

}
// ===============================
// CHAPTER 4
// ===============================
function chapter4(){

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>🌹 Chapter 4 🌹</h2>

        <h3>Things I Love About You</h3>

        <p>❤️ Your beautiful smile.</p>

        <p>❤️ Your caring heart.</p>

        <p>❤️ The way you make my bad days better.</p>

        <p>❤️ Your kindness and your love.</p>

        <button onclick="chapter5()">
            Continue ❤️
        </button>

    `;

}

// ===============================
// CHAPTER 5
// ===============================
function chapter5(){

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>💕 Chapter 5 💕</h2>

        <h3>Our Memories</h3>

        <p>
        Every laugh we've shared...
        </p>

        <p>
        Every conversation...
        </p>

        <p>
        Every moment with you has become a beautiful memory.
        </p>

        <button onclick="chapter6()">
            Next ❤️
        </button>

    `;

}

// ===============================
// CHAPTER 6
// ===============================
function chapter6(){

    document.getElementById("story").innerHTML = `

        <h2>📸 Chapter 6 📸</h2>

        <h3>Our Photos</h3>

        <img id="galleryImage"
             src="images/pic1.jpg"
             style="width:250px;border-radius:15px;">

        <br><br>

        <button onclick="nextPhoto()">
            Next Photo 📷
        </button>

        <br>

        <button onclick="chapter7()">
            Continue ❤️
        </button>

    `;

    photoIndex = 0;

}

// ===============================
// PHOTO GALLERY
// ===============================

let photos = [

    "images/pic1.jpg",

    "images/pic2.jpg",

    "images/pic3.jpg",

    "images/pic4.jpg"

];

let photoIndex = 0;

function nextPhoto(){

    photoIndex++;

    if(photoIndex >= photos.length){

        photoIndex = 0;

    }

    document.getElementById("galleryImage").src = photos[photoIndex];

}

// ===============================
// CHAPTER 7
// ===============================
function chapter7(){

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>🌙 Chapter 7 🌙</h2>

        <h3>Dreams Together</h3>

        <p>
        I hope we continue making amazing memories together.
        </p>

        <p>
        I want to laugh with you...
        </p>

        <p>
        Travel with you...
        </p>

        <p>
        Grow together...
        </p>

        <p>
        And always choose each other.
        </p>

        <button onclick="chapter8()">
            Continue ❤️
        </button>

    `;

}
// ===============================
// CHAPTER 8
// ===============================
function chapter8(){

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>❤️ Chapter 8 ❤️</h2>

        <h3>My Promise</h3>

        <p>
        I promise to always respect you.
        </p>

        <p>
        I promise to always support you.
        </p>

        <p>
        I promise to stay beside you through every challenge.
        </p>

        <button onclick="chapter9()">
            Continue ❤️
        </button>

    `;

}

// ===============================
// CHAPTER 9
// ===============================
function chapter9(){

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>💍 Chapter 9 💍</h2>

        <h3>Forever</h3>

        <p>
        Every day I choose you.
        </p>

        <p>
        Every tomorrow I will still choose you.
        </p>

        <p>
        Thank you for being my happiness.
        </p>

        <button onclick="chapter10()">
            Final Chapter ❤️
        </button>

    `;

}

// ===============================
// CHAPTER 10
// ===============================
function chapter10(){

    createHearts();

    document.getElementById("story").innerHTML = `

        <img src="images/carlos.png" id="character">

        <h2>🎉 Final Chapter 🎉</h2>

        <h3>I Love You, Kristine ❤️</h3>

        <p>
        Thank you for playing this little game.
        </p>

        <p>
        I made it because I wanted to remind you
        how special you are to me.
        </p>

        <p>
        I hope we continue making wonderful memories together.
        </p>

        <h2 style="color:#ff4d88;">
        Forever & Always ❤️
        </h2>

        <br>

        <button onclick="showGallery()">
            📸 Our Gallery
        </button>

        <br>

        <button onclick="location.reload()">
            🔄 Play Again
        </button>

    `;

}

// ===============================
// GALLERY
// ===============================
function showGallery(){

    document.getElementById("story").innerHTML = `

        <h2>📸 Our Memories 📸</h2>

        <img src="images/pic1.jpg" width="250" style="border-radius:15px;"><br><br>

        <img src="images/pic2.jpg" width="250" style="border-radius:15px;"><br><br>

        <img src="images/pic3.jpg" width="250" style="border-radius:15px;"><br><br>

        <img src="images/pic4.jpg" width="250" style="border-radius:15px;"><br><br>

        <h2>❤️ I Love You So Much ❤️</h2>

        <p>
        Thank you for being my girlfriend.
        </p>

        <button onclick="location.reload()">
            ❤️ Play Again
        </button>

    `;

}

// ===============================
// FLOATING HEARTS
// ===============================
function createHearts(){

    for(let i=0;i<50;i++){

        setTimeout(function(){

            let heart=document.createElement("div");

            heart.className="heart";

            heart.innerHTML="❤️";

            heart.style.left=Math.random()*100+"vw";

            heart.style.fontSize=(20+Math.random()*30)+"px";

            document.body.appendChild(heart);

            setTimeout(function(){

                heart.remove();

            },5000);

        },i*120);

    }

}