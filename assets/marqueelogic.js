let isFirstTime = true
let marqueeTimer

function startMarquee() {
    const messages = [
        "Cruising the Canyon - bazillions of wisdom in 100 pages.",
        "The side buttons don't work yet. Sorry!",
        "Get on Bryce and create something RIGHT NOW!",
        "This thing sure does repeat a lot...",
        "Don't like 'em big? Try the slim or survivalist edition!",
        "@@@@ LISTEN TO ALL OF MY POLITICAL TAKES AND MAKE THEM YOURS WOOOOOOOOO @@@@",
        "‣ Now Playing Song (Remastered) by Guy ‣",
        "Don't you dare go look at my hideous code.",
        "undefined  denifednu",
        "Isn't this kinda paradoxical? Having a website made in 2026 look like this?",
        "There is nothing at sr64dd.github.io/xxx.html, so don't look.",
        "If this marquee was a person it would be everyone's favourite.",
        "Bryce 3D materials tierlist coming never.",
        "Sure! Here's 10 funny jokes that will have your readers rolling on the floor laughing! --- Knock knock. Who's there? An owl. Who? You! --- If you'd like more crass jokes or something that tugs at the heartstrings, let me know. You're bound to make someone laugh.",
        "√ Well, that's what they said yesterday. There's nothin' left to do but pray. I think it's time I found a new religion. Whoa, it's so insane to synthesize another strain. There's something in these futures that we have to be told! √",
        "Look at that! Now I'm blue!",
        'Are you a "the odds are 50/50 either way" person or a "the odds become 2/3 if you switch" person?',
        "√ If you're looking for the life that's in you (whatchu do?) And you tryna figure how you gon' do. Let the Guiding Lights take ya. √",
        "Sweet mother of pearl. Some people, I tell ya, some people...",
        'I believe "ai art" is art if the "t" is stupid, "i" is yes, "r" is are, and "a" is you.',
        "Don't go looking at the github repository! It'll ruin the magic!",
        "TEST TEST... ABDC., () xxx has Released! 0123ABDC., () xxx has Released! 0123... TEST OVER",
        "What's the derivative of 64/3 * d^3?",
        "Guys, I have a confession... none of my renders were made in Bryce... I just use Blender for all of my works... please forgive me.",
        "Bag some goodies! Bag them! NOW!",
        "Listen to me carefully. You and only you can see this marquee. A very special item is located in Hilbert's Leisure Centre. Pool 64. Meet me there.",
        "3D Rendered marble vaporave knight to d64...",
        "CONGRATS!!!! You are visitor [64 DD] and have won a complimentary 500 MATERIALS for Bryce! Send over your details to redeem your prize!",
        "VIRUS DETECTED! VIRUS DETECTED! EVACUATE!",
        ";====_+==}=]|s$$NM!L++++===-=----==",
        "=[=======-- En guarde!",
        "Little steps lead to big change or something idk.",
        "Software reveal at 100K Followers!",
        "If your arm got cut off, would it hurt? Keep in mind, the nerves are cut off with it, and also in this scenario size does affect the pain. Also, Pinocchio's nose will not shrink back if he tells the truth. Additionally, the cut is instantaneous and performed via laser. And if you still can't reach a consensus, remember that chickens have been able to survive for a few minutes after their heads have been cut off. Take your time to think of an answer.",
        "What -core is this website?",
        "This site's a whole lotta nothing, huh?",
        "Always remember any texture can be a good cloud!",
        "My favourite colour is #3b5c0c",
        "For the longest time, the human character with brown hair and grey shirt had no name. How odd to me and me only...",
        "This marquee has been subtle foreshadowing for something huge.",
        "I hope you're having a splendid day.",
        "If there are other universes out there with intelligent life, do you reckon they have Bryce 3D as well?",
        "Ever type 'lol' with the straightest face possible? Like the room will be silent and I'll type 'lol' and the room will remain silent.",
        "Get on your 'all that matters is how good I am at something' ark.",
        "Next on KRNL.TV - Each new patient is a bone-chilling mystery. Tonight, watch C. MD battle against a brave bot infested with viruses. Will the crew be able to handle such a grave patient? Find out... very shortly!",
        "We NEED more songs that use the didgeridoo.",
        "√ And so I wonder... Will I win? Or will I lose? √",
        "'Hey, that rally kind of had a rhythm to it.' 'Huh, what a cosmic coincidence...'",
        "let randomString = messages[Math.floor(Math.random() * messages.length)];",
        "\"\"\"In the future, art will be randomly generated\" mfs when humanity triumphs over automaton\" Or something idk I don't draw\" thank you for reading.",
        "hi",
        "There's something hidden on this page for sure.",
        "Keeping checking. The secret's somewhere here.",
        "Did you know? For any application on earth you'll only ever need a max of 11 digits of pi? That's 3.141592653589, plus one more for good measure ;)",
        "Feeling pretty rarified right now. Don't mind my parlance, just flexing my vernacular.",
        "˙ʍou ǝnlq ɯ,I ʞuᴉɥʇ I 'ʞO",
        "Feeling very 𝓯𝓻𝓮𝓼𝓱. Anyone else feeling 𝓯𝓻𝓮𝓼𝓱",
        "「スーパー・尿・スープ」。何て書いてあったのか、さっぱり分からない。",
        "You know what? Try going to sr64dd.github.io/xxx.html. You're gonna look so stupid!",
        "Would you believe this is the unsafe marquee?",
        "false. I mean null. I mean undefined.",
        "Hey, it's me. The marquee writer. I'm actually a third party unrelated to superrender64dd. I hope you like my funny words.",
        "Betcha you can. Betchya you will!",
        "Realize this now, you are cracked! You're so cracked you make the stone hinges blush. You're so cracked you give a homebrewed Wii a run for its money. You're so cracked you're unsafe to drink out of!",
        "In the future, will the marquee be randomly generated?... NEVER!",
        "Extra! Extra! More stuff to read has landed on the site! And don't worry. It's not educational ;)",
        "If you were to describe something that is empty, would you use baron, barron, baren, or barren?",
        "Now Boarding flights 9 to Arecaceby, 15 to Aerostruct.",
        "Why not have a drink?",
        "If you say two monologues one after the other, are they really two monologues?",
        "Projected to be 100 subpages on this site by 2090.",
        "Trust me, reading this marquee is better for your soul than whatever else you were doing.",
        "That's ______, every _______, because it's not about _______; it's _______, and honestly? That's ________!",
        "Sorry if this marquee has been referencing irritating real world phenomena.",
        "And now, watch as I slow down time to a crawl!",
        "\"Gorgeous Bryce Artist at 3:00, but don't make it too obvious\" (o-o) --> (}",
        "You have  2  new messages. [1] Read First, [2] Read All, [3] Delete All, [4] Delete ALL.",
        "Dude that's so retro dude! It's like that SNEEZE or whatever nintendo made!",
        "Show your caps lock key a bit of love, huh?",
        "Why are they 88x31?",
        "Feel like you've been here before? Erm, no?",
        "Move forward!",
        "Why not take a break? You can pause the game by pressing (+).",
        "If I'm looking at something, and that something has... depth... I think that thing is pretty cool!",
        "Will it work? You tell me genius.",
        "I definitely should have done something far more productive than writing this.",
        "Need help cleaning your car? Hit up my new biz at 3472 635 639 and we'll sort ya out!",
        "Stop and ask how your computer is doing today.",
        "Looks like we've got far bigger fish to fry than Comic Sans now...",
        "√ Shooting stars shining, as love starts to flow. Sparks flying as passion starts to glow. √"
    ];
    let randomString = messages[Math.floor(Math.random() * messages.length)];
    if (isFirstTime) {
        randomString = "Merry Christmas!   Super Render 64 DD  "
        isFirstTime = false
    };
    if (safeMarquee) {
        randomString = "Download Cruising the Canyon below! There are three different versions to choose from, each varying in size and content. If you only wish to read and not download, go to the Revised Edition. If you want a smaller version or intend on sharing the book to others, try the other lightweight options. Thank you for reading!"
    };
    marq1.textContent = randomString;
    
    requestAnimationFrame(() => {
        marq1.style.animation = "none";
        marq1.offsetHeight; 

        const containerWidth = marquee.offsetWidth;
        const textWidth = marq1.scrollWidth;
        const distance = containerWidth + textWidth;
        const duration = distance / 130;

        marq1.style.setProperty("--start-x", `${containerWidth}px`);
        marq1.style.setProperty("--end-x", `${-textWidth}px`);
        
        marq1.style.animation = `marquee-content ${duration}s linear forwards`;

        clearTimeout(marqueeTimer);
        marqueeTimer = setTimeout(() => {
            console.log("MARQUEE TIMER FIRED");
            if (!document.hidden) {
                startMarquee();
            }
        }, duration * 1000 + 100);
    });
}

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        startMarquee();
    }
});

startMarquee();