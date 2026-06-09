const topicBox =
document.getElementById("topics");

let topics =
JSON.parse(localStorage.getItem("topics")) || [];

function loadTopics(){

topicBox.innerHTML="";

topics.forEach(topic=>{

topicBox.innerHTML += `
<div class="card">

<h2>${topic.title}</h2>

<h4>${topic.category}</h4>

<p>${topic.content}</p>

</div>
`;

});

}

loadTopics();

document
.getElementById("search")
.addEventListener("keyup",function(){

const value =
this.value.toLowerCase();

document
.querySelectorAll(".card")
.forEach(card=>{

card.style.display=
card.innerText
.toLowerCase()
.includes(value)
? "block"
: "none";

});

});