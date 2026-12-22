var trophies = {
    1 : {
        "name" : "Supreno",
        "class" : "sr64",
        "bio" : `He's the face of the Super Render 64 identity! He's been here from the very start, and don't worry. He's not going anywhere. It's Supreno!
                <br><br>With a design very loosely inspired by a bob omb, Supreno is one of the many bomb-shaped objects in the SR64 universe. He's a bit crude but is able to appreciate finer arts like old CGI renders, though his roommates don't really see it that way.
                <br><br>He's sort of the star of the show. His branding is on every corner of the site, he's the go-to character for animations. All of that attention doesn't really keep the ego at bay. And it doesn't help that Supreno is somewhat of an agent of chaos. Nevertheless, once his mind is on something, good or bad, nothing can stop him.
                <br><br>...except anything that requires hands. The main bomb is severly lacking in limbs, and unfortunately he doesn't get the "armless character makes whatever they're holding float" treatment. But that just gives him another excuse to boss around his two roommates.
                `
    },
    2 : {
        "name" : "Jami",
        "class" : "sr64",
        "bio" : `Jami was the first humanoid character (source desperately needed) I made for Bryce and that's very telling. Among having a short temper and a general distain for Supreno, Jami (or at least the 2D iteration) hates the old chunky spherical 3D version of herself.
                <br><br>But about that short temper. It doesn't help that she lives with two very difficult people being Supreno and Martar. She's also the most capable of the three due to her genetic lottery jackpot of having arms, legs, and a face! This makes her the least detestable of the three, leading their social circle to kind of revolve around her relations.
                <br><br>She's also a bit gloatful given that she's the most attractive of the three by a mile (again, the arms-legs-face combo). She may not always be the most rational in an argument, but she'll say her part and stand her ground, even if she's completely wrong.`
    },
    3 : {
        "name" : "Martar",
        "class" : "sr64",
        "bio" : `Out of the main three, Martar is definitely the calmest. Though he did use to hang out with another crowd of robots which tested him a lot more. However it's easy to be the most sane person in the room when the other two are having a battle of words. Really loud words too.
                        <br><br>Martar specialises in cooking. You'd think a robot wouldn't be good at cooking given the soul that you'd expect to put in to your creation, but that's more an argument for Martar having a soul. However, he can't taste food, and he doesn't even eat food! His "digesting" is just lifting his head lid and letting the food dissolve in acid. So clearly out of the main three, none of them are the smartest. 
                        <br><br>Despite his cool composure, sometimes Supreno and Jami's antics can wear him thin. But it only takes one night without his superb cooking for them to give him the respect he deserves.`
    },
    4 : {
        "name" : "Moon Float",
        "class" : "sr64dd",
        "bio" : `Moon Float is a bit of an odd guy. On one hand, he's very kind and collected, probably the most respectful out of the people he hangs around. But that's the other thing, he's surrounded by people who aren't too respectful. He lives with the Cultist and the two often... transcend reality...
                        <br><br>They're also neighbours to Supreno, Jami, and Martar, so whatever hijinks they get into usually includes Moon Float too, whether he wants to be apart of it or not. It can be hard for a guy as compassionate as himself to catch a break, but that doesn't stop him from loving his friends and staying optimistic.
                        <br><br>Oh, and he's also made of rubber. Throw him into the sky and he might just escape our atmosphere. `
    },
    5 : {
        "name" : "Cultist",
        "class" : "ms",
        "bio" : `The Cultist, or Cultist, Culty, Tiss, or really any version of the word Cultist with random letters removed, is a character from one of my old game jam games. She's well versed in gun battles and even knows a bit of dark magic. She can easily fend off any foes that cross her.
                        <br><br>Though she can't as easily fend off the urge to get a little bit high, just a wee bit high. I mean, what good is that dark magic if it's all attacks and defense and no fun and games! She's pretty mellow (or more likely mellowed) and isn't phased by much of what happens, presumably because she's seen it all already.
                        <br><br>Moon Float tends to trust her a lot, so usually he joins in on the fun too.`
    }
}





function changeTrophy() {
    let trophyInput = document.getElementById("trophynumber");
    let trophyName = document.getElementById("charname");
    let trophyClass = document.getElementById("charclass");
    let trophyBio = document.getElementById("charbodycontainer");
    let trophyModel = document.getElementById("trophy");

    trophyName.innerText = trophies[currentTrophy].name
    trophyClass.innerText = trophies[currentTrophy].class
    trophyBio.innerHTML = trophies[currentTrophy].bio + "<br><br>"
    let modelname = trophies[currentTrophy].name.replaceAll(" ","").replaceAll('"',"")
    trophyModel.src = "assets/images/charbios/" + modelname + ".webm"
    trophyInput.value = currentTrophy
    trophyBio.scrollTo(0, 0)
    console.log("Value in DOM:", trophyInput.value, "| Type of currentTrophy:", typeof currentTrophy);
    trophyModel.addEventListener("canplay", function() {
        setTimeout(function() {
            trophyModel.play();
        }, 5000);
    });
}

function incrementTrophy(amount) {
    if (amount == -1 && currentTrophy >= 2) {
        currentTrophy -= 1
        changeTrophy()
    }
    else if (amount == 1 && currentTrophy < Object.keys(trophies).length) {
        currentTrophy += 1
        changeTrophy()
    }
}

function getInputTrophy() {
    let newTrophy = Number(document.getElementById("trophynumber").value)
    if (newTrophy != NaN && newTrophy > 0 && newTrophy < (Object.keys(trophies).length+1)) {
        currentTrophy = Number(document.getElementById("trophynumber").value)
    }
    changeTrophy()
}

document.getElementById("trophynumber").addEventListener('change', getInputTrophy);
changeTrophy()