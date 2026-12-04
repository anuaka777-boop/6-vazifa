import React, { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState([])
  const [data, setData] = useState("")
  const [tax, setTax] = useState("")
 

  

  function addBtn() {
    if (data.trim() === "") return
    setText([...text, { id: Date.now(), name: data }])
    setData("")
  }

  function Delet(id) {
    setText(text.filter((person) => person.id !== id))
  }

function btntahrirlash(id) {
setText(
  text.map((tex) => {
    if(tex.id === id){
      return {id: id, name: tax}
    }else{
      return tex
    }
  })
)
setTax("")
}

  return (
    <div className="box">
      <div className="input_menu">
        <div className="inputAdeBtn">
          <input
            type="text"
            value={data}
            placeholder="mavzu qoshish"
            onChange={(e) => setData(e.target.value)}
            
          />
          <button onClick={addBtn}>add</button>
        </div>
 <input type="text" 
 value={tax}
  onChange={(e) => setTax(e.target.value)} placeholder='tahrirlash'/>
    

        {text.map((item) => (
          <div className="deletAdeText" key={item.id}>
            <h2>{item.name}</h2>
            <button className="tehrirlash" onClick={() => btntahrirlash(item.id)}>
              tahrirlash
            </button>
            <button onClick={() => Delet(item.id)}>dalet</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App