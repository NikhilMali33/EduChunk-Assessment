
const editor = document.getElementById("editor");

const boldBtn = document.getElementById("boldBtn");

const italicBtn = document.getElementById("italicBtn");

const strikeBtn = document.getElementById("strikeBtn");

const syncIndicator = document.getElementById("syncIndicator");



let isRemoteUpdate = false;




function flashIndicator() {

    syncIndicator.classList.add("active");


    setTimeout(() => {

        syncIndicator.classList.remove("active");

    }, 500);

}





function sendUpdate(action) {

    if (isRemoteUpdate) {

        return;

    }


    window.parent.postMessage(

        {

            type: "FORMAT_SYNC",

            action: action,

            html: editor.innerHTML

        },

        "*"

    );

}






boldBtn.addEventListener("click", () => {

    document.execCommand(

        "bold",

        false,

        null

    );


    sendUpdate("bold");

});







italicBtn.addEventListener("click", () => {

    document.execCommand(

        "italic",

        false,

        null

    );


    sendUpdate("italic");

});








strikeBtn.addEventListener("click", () => {

    document.execCommand(

        "strikeThrough",

        false,

        null

    );


    sendUpdate("strikeThrough");

});









editor.addEventListener("input", () => {

    sendUpdate("typing");

});








window.addEventListener(

    "message",

    (event) => {


        const data = event.data;



        if (

            data.type === "FORMAT_SYNC"

        ) {


            isRemoteUpdate = true;


            editor.innerHTML = data.html;


            flashIndicator();


            isRemoteUpdate = false;

        }

    }

);
