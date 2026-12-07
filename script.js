let btn1 = document.querySelector("#ply2");
let btn2 = document.querySelector("#ply3");
let btn3 = document.querySelector("#ply4");
let btn4 = document.querySelector("#ply5");
let btn5 = document.querySelector("#ply6");
let btn6 = document.querySelector("#ply7");
let btn7 = document.querySelector("#ply8");
let btn8 = document.querySelector("#ply9");
let namechooser = document.querySelector(".namechooser");

let inputContainer = document.querySelector(".inputcontainer");
let nameChooserContainer = document.querySelector(".namechoosercontainer");


btn1.addEventListener('click', () => onclickfunc(2));
btn2.addEventListener('click', () => onclickfunc(3));
btn3.addEventListener('click', () => onclickfunc(4));
btn4.addEventListener('click', () => onclickfunc(5));
btn5.addEventListener('click', () => onclickfunc(6));
btn6.addEventListener('click', () => onclickfunc(7));
btn7.addEventListener('click', () => onclickfunc(8));
btn8.addEventListener('click', () => onclickfunc(9));

let playerchooser = document.querySelector(".playerchooser");

function onclickfunc(players) {
    inputContainer.classList.add("display");
    nameChooserContainer.classList.add("display");
    namechooser.innerHTML = "<h3>Enter the names of player</h3>";
    for (let i = 1; i <= players; i++) {
        let input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Enter player name";
        namechooser.append(input);
    }
    let enter = document.createElement("button");
    enter.textContent = "Enter";
    namechooser.append(enter);
    enter.addEventListener('click', () => playerSave());

    let options = document.querySelectorAll(".namechooser input");
    let playersName = [];
    function playerSave() {

        nameChooserContainer.classList.remove("display");

        options.forEach(playname => {
            playersName.push(playname.value);
        });
        // console.log(playersName);
        if (playersName.length === players) {
            function choosing() {
                let ranklist = [];
                while (ranklist.length < playersName.length) {
                    let winner = Math.floor(Math.random() * (playersName.length));
                    if (ranklist.includes(playersName[winner])) {
                        continue;
                    }
                    else {
                        // console.log(winner);
                        // ranklist.push(winner);
                        ranklist.push(playersName[winner]);
                        // console.log(ranklist);
                    }
                }
                console.log(ranklist);
                // choosing();
                // result shown
                for (let i = 0; i < ranklist.length; i++) {
                    setTimeout(() => {
                        let playername = document.createElement("div");
                        playername.id = `rank${i}`;
                        playername.className = "rankers";
                        playername.textContent = `Rank ${i + 1} : ${ranklist[i]}`;
                        console.log(playername);
                        playerchooser.append(playername);
                        // console.log(playername.id);
                    }, 400 * (i));


                }



            }
            
            let notwork = 0;
            for (let i=0; i < players; i++) {

                for (let j = 0; j < players; j++) {
                    if (playersName[i] == playersName[j] && i !== j || playersName[j] === "") {
                        // location.reload();
                        console.log("break hua")
                        notwork++;
                        break;
                    } else {
                        console.log("contuniur hua")
                        // choosing();
                    }
                }
            }
            if(notwork === 0){
                choosing();
            }
            else if(notwork > 0){
                location.reload();
                alert("Enter Correct values");
            }
        }





    }

}


// result show


