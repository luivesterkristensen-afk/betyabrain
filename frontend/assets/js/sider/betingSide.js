export function betSide(place){

    place.innerHTML=""

    const overskrift = document.createElement("h1")

    place.appendChild(overskrift)

    overskrift.innerText="Bet Ya Brain"




    const urDiv = document.createElement("div")
    const img = document.createElement("img")
    const tid = document.createElement("h2")

    urDiv.appendChild(img)
    urDiv.appendChild(tid)
    place.appendChild(urDiv)
    
    let time =60
   let Interval = setInterval(() =>{
        time=time-1
        tid.innerText=time
        if(time===0){
            clearInterval(Interval)
            

        }

    },1000)
    setTimeout(() => {
       


    },60000)
    img.src="./assets/img/urIcon.svg"
    

    
    
    const genreDiv = document.createElement("div")
    const genre1 = document.createElement("button")
    const genre2 = document.createElement("button")
    const genre3 = document.createElement("button") 
    
    
    place.appendChild(genreDiv)
    genreDiv.appendChild(genre1)
    genreDiv.appendChild(genre2)
    genreDiv.appendChild(genre3)

    genre1.innerText="Genre"
    genre2.innerText="Genre"
    genre3.innerText="Genre"
    
    
    const playerList = document.createElement("div")
    
    
    const betDiv = document.createElement("div")
    const betInput = document.createElement("input")
    const betknap = document.createElement("button")
    const ignorKnap = document.createElement("button")

    place.appendChild(betDiv)
    betDiv.appendChild(betInput)
    betDiv.appendChild(betknap)
    betDiv.appendChild(ignorKnap)

    betknap.innerText="Bet"
    ignorKnap.innerText="Ignor"






}