var tl = gsap.timeline({scrollTrigger:{
    trigger:"#main",
    start:"75% 50%",
    end:"100% 50%",
    scrub:5,
    duration:1,
    pin:true,
}});



tl.to(
    ".img",{
        width:"100vw",
        height:"100vh",
    }
)

gsap.to("a", {
    y: "-40%",
    opacity: 1,
    duration: 5,
    ease: "power3.out",
    stagger: 0.2, // optional - ek ek karke
    delay:1
});