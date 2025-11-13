// import LocomotiveScroll from 'locomotive-scroll';

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnimation(){
    var t1 = gsap.timeline();

    t1.from("#nav",{
        y:'-10',
        opacity:0,
        duration : 1.5,
        ease : Expo.easeInOut
    }).to(".boundingelem",{
        y:0,
        ease: Expo.easeInOut,
        duration:1.2,
        delay: -1,
        stagger: .1
    })
    // .from("#herofooter",{
    //     y:-10,
    //     opacity:0,
    //     ease: Expo.easeInOut,
    //     duration:1.5,
    //     delay: -1
    // })
}

let timeout;

 function skewCircle(){
    var xScale = 1;
    var yScale = 1;


    let xPrev =0;
    let yPrev = 0;

    window.addEventListener("mousemove", function(dets){
        clearTimeout(timeout);
        xScale =gsap.utils.clamp(.8,1.2, dets.clientX - xPrev);
        yScale = gsap.utils.clamp(.8,1.2, dets.clientY - yPrev);
 
        xPrev = dets.clientX;
        yPrev = dets.clientY;
        circleMouseFollower(xScale,yScale);

       timeout = setTimeout(function (){
     document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)  scale(1,1)`
        },100)
    });

}

document.querySelectorAll(".elem").forEach(function (elem) {
    let rotate = 0;
    let difference = 0;
    elem.addEventListener("mouseleave", function(details){
        // ye h y axis ke liye
    //    var diff = details.clientY - elem.getBoundingClientRect().top;
    // x axis ke liye
    //    difference = details.clientX - rotate;
    //    rotate = details.clientX;
        gsap.to(elem.querySelector("img"),{
            opacity:0,
            ease:Power3,
            // top: diff,
            // left : details.clientX,
            // rotate : gsap.utils.clamp(-20,20,difference * 0.4)
        })
    })

elem.addEventListener("mousemove", function(details){
    // ye h y axis ke liye
   var diff = details.clientY - elem.getBoundingClientRect().top;
// x axis ke liye
   difference = details.clientX - rotate;
   rotate = details.clientX;


    gsap.to(elem.querySelector("img"),{
        opacity:1,
        ease:Power3,
        top: diff,
        left : details.clientX,
        rotate : gsap.utils.clamp(-20,20,difference * 0.4)
    })
})
});










// for circlemousefollower
function circleMouseFollower(xScale,yScale){
    window.addEventListener("mousemove",function(dets){
     document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)  scale(${xScale}, ${yScale})`
    })
}

circleMouseFollower();
firstPageAnimation();
skewCircle();