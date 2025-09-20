
import { useState } from 'react'
import './App.css'



function App() {
   const [team, setTeam] = useState([])
   const [money, setMoney] =useState(100)
   const [zombieFighters, setZombieFighters] = useState([
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
]
)

  function handleAddFighter(fighter) {
    // team.push(fighter)
    if (fighter.price <= money){ 
      setTeam([...team, fighter ])
      setMoney(money - fighter.price)
      setZombieFighters((prevZombieFighters) => prevZombieFighters.filter((zombieFighters) => zombieFighters.id !== fighter.id))
      let strength = fighter.strength
      let agility = fighter.agility
      for (let i = 0; i < team.length; i++){
       
  strength += fighter.strength
  agility = fighter.agility
}
console.log(strength, agility)
      
    } else {
      console.log("Not enough money")
    }
    
    
  }

  function handleRemoveFighter(fighter){
    setTeam((prevTeam) => prevTeam.filter((team) => team.id !== fighter.id))
    setZombieFighters([...zombieFighters, fighter])
    setMoney(money + fighter.price)

  }

  

  return (
    <>
      <h1>Zombie Fighters</h1>
        <ul>
          {zombieFighters.map((zombieFighter) => (
            <li key={zombieFighter.id}>
              Name: <strong>{zombieFighter.name}</strong>
              Strength: <strong>{zombieFighter.strength}</strong>
              Price: <strong>{zombieFighter.price}</strong> 
              Agility:<strong>{ zombieFighter.agility}</strong><br /> <img src={zombieFighter.img} alt="" />
              <button onClick={() => handleAddFighter(zombieFighter)} value={zombieFighter.id}>submit</button>
            </li>
          
          ))}
        </ul>
    <div><h2>Money: {money}</h2></div>
    <h1>Your Team:</h1>
     {!team.length ? <p>Add Fighter to your team</p>: ""}
    <h2>Total Strength: {team.reduce((sum, fighter) => sum + fighter.strength, 0)} </h2>
     <h2>Total Agility: {team.reduce((sum, fighter) => sum + fighter.agility, 0)} </h2>
    <p>{team.map((fighter) => (
      
      <li key={fighter.id}>
              Name: {fighter.name}
              Strength:{fighter.strength} 
              Price:{fighter.price} 
              Agility:{fighter.agility}<br /> <img src={fighter.img} alt="" />
               <button onClick={() => handleRemoveFighter(fighter)} value={fighter}>Remove</button>
            </li>
    )

    )}</p>
    </>
  )
}

export default App
