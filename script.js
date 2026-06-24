//------Nav bar logic for the mobile view------
const nav_button = document.getElementById("mobile-nav-button");
const mobile_lines = document.querySelectorAll(".mobile-nav-line");
const nav = document.getElementById("nav");
const content = document.getElementById("content");
nav_button.addEventListener("click", () => {
    nav.classList.toggle("show");
    for(let i = 0; i < mobile_lines.length; i++) {
        mobile_lines[i].style.stroke= ("white");
    }

});


//-------- Logic for the Features tab section --------

const bookmark_content = document.getElementById("bookmark-tab");
const intelligent_content = document.getElementById("intelligent-tab");
const share_content = document.getElementById("share-tab");

 
document.getElementById("tab-topic-1").addEventListener("click", function () {
    document.getElementById("tab-topic-1").classList.add("active-tab-topic");
    bookmark_content.classList.add("active-tab-content");
    document.getElementById("tab-topic-2").classList.remove("active-tab-topic");
    document.getElementById("tab-topic-3").classList.remove("active-tab-topic");
    intelligent_content.classList.remove("active-tab-content");
    share_content.classList.remove("active-tab-content");
    // intelligent_content.style.display = "none";
    // share_content.style.display = "none";
    // bookmark_content.style.display = "block";
    intelligent_content.classList.add("deactive-tab-content");
    share_content.classList.add("deactive-tab-content");
});

document.getElementById("tab-topic-2").addEventListener("click", function () {
    document.getElementById("tab-topic-2").classList.add("active-tab-topic");
    intelligent_content.classList.add("active-tab-content");
    document.getElementById("tab-topic-1").classList.remove("active-tab-topic");
    document.getElementById("tab-topic-3").classList.remove("active-tab-topic");
    bookmark_content.classList.remove("active-tab-content");
    share_content.classList.remove("active-tab-content");
    // intelligent_content.style.display = "block";
    // share_content.style.display = "none";
    // bookmark_content.style.display = "none";
    bookmark_content.classList.add("deactive-tab-content");
    share_content.classList.add("deactive-tab-content");
});

document.getElementById("tab-topic-3").addEventListener("click", function () {
    document.getElementById("tab-topic-3").classList.add("active-tab-topic");
    share_content.classList.add("active-tab-content");
    document.getElementById("tab-topic-1").classList.remove("active-tab-topic");
    document.getElementById("tab-topic-2").classList.remove("active-tab-topic");
    bookmark_content.classList.remove("active-tab-content");
    intelligent_content.classList.remove("active-tab-content");
    // intelligent_content.style.display = "none";
    // share_content.style.display = "block";
    // bookmark_content.style.display = "none";
    bookmark_content.classList.add("deactive-tab-content");
    intelligent_content.classList.add("deactive-tab-content");
});


// ------ Logic for the FAQ section ------

function hideAnswers() {
    document.querySelectorAll(".ans").forEach((a) => {
        a.style.display = "none";
    });
}

document.querySelectorAll(".qna-set").forEach((qna) => {
    qna.addEventListener("click", () => {
        hideAnswers();
        qna.querySelector(".ans").style.display = "block";
    });
})