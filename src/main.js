import './style.css'
 import gsap from 'gsap'

 gsap.from(".box",{
  x:"400",
  rotate:"720",
  duration:"3",
  ease:"bounce.out"
})
// gsap.fromTo(".box2",{opacity:"0",scale:"0.5"},{opacity:"1",scale:"1"})

// create a plain object {score:0} and tween its score to 500 over 3 sec, logging the rounded value on every update 
gsap.set(".box2",{score:"0",x:"500",duration:"3"})

const obj = { score:0};
gsap.to(obj,{
  score: "500",
  duration:"3",
  onUpdate:()=>{
    console.log(Math.round(obj.score))
  }
})