function goToChapter(chapter){

    document.getElementById(chapter).scrollIntoView({
        behavior: "smooth"
    });

}


const activities = Array.from(document.querySelectorAll("li"))
.map(item => item.innerText);


function randomActivity(){

    let random = Math.floor(Math.random() * activities.length);

    document.getElementById("activity").innerHTML =
    activities[random];

}

function setTheme(theme){

    document.body.className = theme;

}

function searchActivities(){

    let input = document
        .getElementById("search")
        .value
        .toLowerCase();

    let activities = document.querySelectorAll(".maincontent li");

    activities.forEach(function(activity){

        if(activity.innerText.toLowerCase().includes(input)){

            activity.style.display = "list-item";

        }

        else{

            activity.style.display = "none";

        }

    });

}