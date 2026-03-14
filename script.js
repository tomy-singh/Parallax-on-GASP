gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".panel").forEach(panel => {

gsap.from(panel.querySelector(".text"), {

scrollTrigger:{
trigger:panel,
start:"top 80%",
toggleActions:"play none none none"
},

y:100,
opacity:0,
duration:1.5

});

});