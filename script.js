const now = new Date();

const day = now.getDate();
const year = now.getFullYear();

const weekdays = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];

const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

document.getElementById("day").innerText = day;
document.getElementById("weekday").innerText = weekdays[now.getDay()];
document.getElementById("month").innerText = months[now.getMonth()];
document.getElementById("year").innerText = year;
