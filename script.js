let topics=JSON.parse(localStorage.getItem("topics"))||[];

let html="";

topics.forEach(topic=>{
html+=`
<div class="card">
<h3>${topic.title}</h3>
<p>${topic.content}</p>
</div>
`;
});

document.getElementById("topics").innerHTML=html;