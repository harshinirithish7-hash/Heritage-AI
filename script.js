/* =====================================================
   HERITAGE AI
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   PRELOADER
===================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.getElementById("preloader");

        loader.classList.add("hide");

    }, 1200);

});


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu(){

    const menu =
        document.getElementById("mobileMenu");

    menu.classList.toggle("show");

}


/* =====================================================
   SMOOTH SCROLL
===================================================== */

function scrollToSection(id){

    const element =
        document.getElementById(id);

    if(!element) return;

    element.scrollIntoView({
        behavior:"smooth"
    });

}


/* =====================================================
   OPEN SCANNER
===================================================== */

function openScanner(){

    scrollToSection("scanner");

    setTimeout(() => {

        const panel =
            document.getElementById("uploadPanel");

        panel.style.boxShadow =
            "0 0 60px rgba(214,168,95,.15)";

        setTimeout(() => {

            panel.style.boxShadow = "none";

        },1200);

    },500);

}


/* =====================================================
   IMAGE PREVIEW
===================================================== */

function previewImage(event){

    const file =
        event.target.files[0];

    if(!file) return;


    const reader =
        new FileReader();


    reader.onload = function(e){

        const preview =
            document.getElementById("imagePreview");

        const content =
            document.getElementById("uploadContent");


        preview.src = e.target.result;

        preview.classList.add("show");

        content.style.display = "none";


        runAIAnalysis();

    };


    reader.readAsDataURL(file);

}


/* =====================================================
   DRAG AND DROP
===================================================== */

const uploadPanel =
    document.getElementById("uploadPanel");


uploadPanel.addEventListener(
    "dragover",
    (event) => {

        event.preventDefault();

        uploadPanel.classList.add("dragging");

    }
);


uploadPanel.addEventListener(
    "dragleave",
    () => {

        uploadPanel.classList.remove("dragging");

    }
);


uploadPanel.addEventListener(
    "drop",
    (event) => {

        event.preventDefault();

        uploadPanel.classList.remove("dragging");

        const file =
            event.dataTransfer.files[0];

        if(!file) return;

        if(!file.type.startsWith("image/")){

            showToast("Please upload an image.");

            return;

        }


        const reader =
            new FileReader();


        reader.onload = function(e){

            const preview =
                document.getElementById("imagePreview");

            const content =
                document.getElementById("uploadContent");

            preview.src = e.target.result;

            preview.classList.add("show");

            content.style.display = "none";

            runAIAnalysis();

        };


        reader.readAsDataURL(file);

    }
);


/* =====================================================
   AI HERITAGE ANALYSIS
===================================================== */

function runAIAnalysis(){

    const result =
        document.getElementById("scannerResult");


    document.getElementById("objectName").innerText =
        "Analyzing heritage...";

    document.getElementById("confidenceValue").innerText =
        "...";

    document.getElementById("eraValue").innerText =
        "Processing";

    document.getElementById("regionValue").innerText =
        "Processing";

    document.getElementById("categoryValue").innerText =
        "Processing";

    document.getElementById("valueValue").innerText =
        "Processing";

    document.getElementById("aiDescription").innerText =
        "Heritage AI is examining visual patterns, architectural forms, material characteristics and cultural indicators...";


    setTimeout(() => {

        document.getElementById("objectName").innerText =
            "South Indian Heritage Architecture";

        document.getElementById("confidenceValue").innerText =
            "94%";

        document.getElementById("eraValue").innerText =
            "17th – 19th Century";

        document.getElementById("regionValue").innerText =
            "Tamil Nadu";

        document.getElementById("categoryValue").innerText =
            "Architecture";

        document.getElementById("valueValue").innerText =
            "Exceptional";

        document.getElementById("aiDescription").innerText =
            "The visual characteristics suggest a culturally significant South Indian architectural tradition. The composition, ornamentation and structural patterns indicate a connection to temple or palace craftsmanship. This heritage represents more than physical architecture — it reflects the knowledge, artistry and community practices passed between generations.";

        showToast(
            "AI heritage analysis completed ✦"
        );

    },1800);

}


/* =====================================================
   GENERATE STORY
===================================================== */

function generateStory(){

    const modal =
        document.getElementById("storyModal");

    const title =
        document.getElementById("modalTitle");

    const text =
        document.getElementById("modalText");


    modal.classList.add("show");


    title.innerText =
        "The Stone That Remembered";


    text.innerText =
        "Long before cameras could capture a moment, " +
        "craftsmen carved memories into stone. Every " +
        "column, every curve and every tiny detail carried " +
        "the fingerprints of a generation that believed " +
        "their work should outlive them. " +

        "Years passed. Cities changed. People came and went. " +

        "But the structure remained — quietly watching " +
        "children become parents and parents become stories. " +

        "Today, technology gives us another way to listen. " +
        "Through Heritage AI, an image becomes more than " +
        "pixels. It becomes a doorway into the lives, " +
        "craftsmanship and dreams of people who lived before us.";


}


/* =====================================================
   PLACE STORY
===================================================== */

function generatePlaceStory(){

    const place =
        document.getElementById("placeName").innerText;


    document.getElementById("modalTitle").innerText =
        place;


    document.getElementById("modalText").innerText =
        "Imagine standing here generations ago. " +
        "The sounds were different, the streets were different, " +
        "but the human emotions were remarkably similar. " +
        "People gathered, celebrated, prayed, traded and " +
        "shared stories around this place. " +
        "Heritage survives because communities continue " +
        "to give meaning to the spaces they inherit.";


    document
        .getElementById("storyModal")
        .classList.add("show");

}


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal(){

    document
        .getElementById("storyModal")
        .classList.remove("show");

}


document
    .getElementById("storyModal")
    .addEventListener(
        "click",
        function(event){

            if(event.target === this){

                closeModal();

            }

        }
    );


/* =====================================================
   MAP LOCATION
===================================================== */

function showPlace(
    name,
    location,
    era
){

    document.getElementById("placeName")
        .innerText = name;

    document.getElementById("placeLocation")
        .innerText = location;

    document.getElementById("placeEra")
        .innerText = era;


    showToast(
        "Exploring " + name
    );

}


/* =====================================================
   TIME MACHINE
===================================================== */

const timeData = {

    past:{

        year:"1600s",

        title:"The Beginning",

        text:
        "Imagine the first generation of craftsmen " +
        "shaping this cultural landmark with tools, " +
        "tradition and knowledge passed from teacher to student.",

        image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=85"

    },


    present:{

        year:"2026",

        title:"A Living Memory",

        text:
        "Today, heritage continues to live through " +
        "communities, visitors, artists and generations " +
        "who give old places new meaning.",

        image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=85"

    },


    future:{

        year:"2050+",

        title:"The Future We Preserve",

        text:
        "With responsible restoration and digital preservation, " +
        "future generations could experience these stories " +
        "without losing the authenticity of the past.",

        image:
        "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1600&q=85"

    }

};


function changeTime(
    period,
    button
){

    const data =
        timeData[period];


    document
        .querySelectorAll(".time-btn")
        .forEach(btn => {

            btn.classList.remove("active");

        });


    button.classList.add("active");


    const image =
        document.getElementById("timeImage");


    image.style.opacity = "0";


    setTimeout(() => {

        image.style.backgroundImage =
            `linear-gradient(to top,rgba(0,0,0,.9),transparent),
             url("${data.image}")`;

        document.getElementById("timeYear")
            .innerText = data.year;

        document.getElementById("timeTitle")
            .innerText = data.title;

        document.getElementById("timeText")
            .innerText = data.text;

        image.style.opacity = "1";

    },300);

}


/* =====================================================
   RESTORATION DEMO
===================================================== */

function restoreDemo(){

    const button =
        document.querySelector(".restore-demo .gold-btn");


    button.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> AI RESTORING...';

    button.disabled = true;


    setTimeout(() => {

        button.innerHTML =
            '<i class="fa-solid fa-check"></i> RESTORATION COMPLETE';

        showToast(
            "Heritage photograph restored ✦"
        );


        setTimeout(() => {

            button.innerHTML =
                '<i class="fa-solid fa-wand-magic-sparkles"></i> Run Restoration';

            button.disabled = false;

        },3000);

    },2200);

}


/* =====================================================
   COMMUNITY MEMORY
===================================================== */

function addMemory(){

    const name =
        document.getElementById("memoryName")
        .value.trim();

    const place =
        document.getElementById("memoryPlace")
        .value.trim();

    const memory =
        document.getElementById("memoryText")
        .value.trim();


    if(!name || !place || !memory){

        showToast(
            "Please complete your memory."
        );

        return;

    }


    const wall =
        document.getElementById("memoryWall");


    const card =
        document.createElement("div");


    card.className = "memory-card";


    card.innerHTML = `

        <div class="memory-top">

            <div class="avatar">
                ${name.charAt(0).toUpperCase()}
            </div>

            <div>

                <strong>
                    ${escapeHTML(name)}
                </strong>

                <span>
                    ${escapeHTML(place)}
                </span>

            </div>

        </div>

        <p>
            “${escapeHTML(memory)}”
        </p>

        <div class="memory-date">
            PRESERVED • JUST NOW
        </div>

    `;


    wall.prepend(card);


    document.getElementById("memoryName")
        .value = "";

    document.getElementById("memoryPlace")
        .value = "";

    document.getElementById("memoryText")
        .value = "";


    showToast(
        "Your memory has been preserved ❤️"
    );

}


/* =====================================================
   SECURITY
===================================================== */

function escapeHTML(text){

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message){

    const toast =
        document.getElementById("toast");

    const text =
        document.getElementById("toastText");


    text.innerText = message;

    toast.classList.add("show");


    clearTimeout(window.toastTimer);


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        },3000);

}


/* =====================================================
   KEYBOARD SHORTCUT
===================================================== */

document.addEventListener(
    "keydown",
    function(event){

        if(event.key === "Escape"){

            closeModal();

        }

    }
);