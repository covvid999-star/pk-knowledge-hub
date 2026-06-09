function addTopic(){

const title =
document.getElementById("title").value;

const category =
document.getElementById("category").value;

const content =
document.getElementById("content").value;

if(!title || !content){
alert("Fill all fields");
return;
}

let topics =
JSON.parse(localStorage.getItem("topics"))
|| [];

topics.push({
title,
category,
content
});

localStorage.setItem(
"topics",
JSON.stringify(topics)
);

location.reload();
}

function showTopics(){

let topics =
JSON.parse(localStorage.getItem("topics"))
|| [];

let html="";

topics.forEach((topic,index)=>{

html += `
<div class="card">

<h3>${topic.title}</h3>

<p>${topic.category}</p>

<button class="delete"
onclick="deleteTopic(${index})">
Delete
</button>

</div>
`;

});

document
.getElementById("adminTopics")
.innerHTML = html;

}

function deleteTopic(index){

let topics =
JSON.parse(localStorage.getItem("topics"))
|| [];

topics.splice(index,1);

localStorage.setItem(
"topics",
JSON.stringify(topics)
);

showTopics();

}

showTopics();