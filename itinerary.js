fetch("data/itinerary.json")
2
.then(res => res.json())
3
.then(data => {
4
 
5
buildSidebar(data);
6
loadDay(data.days[0]);
7
 
8
});
9
 
10
function buildSidebar(data){
11
 
12
const nav =
13
document.getElementById("navigation");
14
 
15
let currentCity="";
16
 
17
data.days.forEach(day => {
18
 
19
if(day.city !== currentCity){
20
 
21
currentCity = day.city;
22
 
23
nav.innerHTML += `
24
<div class="city-label">
25
${day.city.toUpperCase()}
26
</div>
27
`;
28
}
29
 
30
nav.innerHTML += `
31
<div class="nav-item"
32
onclick="loadDayById(${day.id})">
33
 
34
<strong>DAY ${day.id}</strong><br>
35
${day.title}
36
</div>
37
`;
38
});
39
 
40
window.tripData = data;
41
}
42
 
43
function loadDayById(id){
44
 
45
const day =
46
window.tripData.days.find(
47
d => d.id===id
48
);
49
 
50
loadDay(day);
51
}
52
 
53
function loadDay(day){
54
 
55
let html = `
56
<h1 class="day-title">${day.title}</h1>
57
<div class="day-date">
58
Day ${day.id} · ${day.date}
59
</div>
60
`;
61
 
62
day.stops.forEach(stop => {
63
 
64
html += `
65
<div class="stop-card">
66
 
67
<div class="stop-time">
68
${stop.time}
69
</div>
70
 
71
<div class="stop-name">
72
${stop.name}
73
</div>
74
 
75
<div class="stop-text">
76
${stop.description}
77
</div>
78
 
79
</div>
80
`;
81
});
82
 
83
document.getElementById("itinerary")
84
.innerHTML = html;
85
}
