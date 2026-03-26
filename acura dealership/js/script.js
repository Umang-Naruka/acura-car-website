document.addEventListener("DOMContentLoaded", function(){

const tabs = document.querySelectorAll(".car-tabs .nav-link");
const contents = document.querySelectorAll(".car-content");

tabs.forEach(tab => {

tab.addEventListener("click", function(){

tabs.forEach(t => t.classList.remove("active"));
contents.forEach(c => c.classList.remove("active"));

this.classList.add("active");

let tabId = this.getAttribute("data-tab");
document.getElementById(tabId).classList.add("active");

});

});

});











