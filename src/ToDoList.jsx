
import { useState } from "react"

function ToDoList() {
    let i=0

    const [tache, setTache] = useState('')
    const [taches, setTaches] = useState([])


    function addTache(event) {
        setTache(event.target.value)

    }

    function addTaches() {
        setTaches(list9dima => [...list9dima, tache])
        setTache("")
    }
    function deleto(index) {
        let copyTaches = [...taches]
        copyTaches.splice(index, 1)
        setTaches(copyTaches)
    }

    return (
        <div className="">
            <h1 className="bg-amber-100 text-6xl text-center">To Do List</h1>
            <div className="flex justify-center align-middle">

                <input
                    className="rounded-lg w-200 h-18 bg-[rgb(197,115,99,0.5)] hover:bg-red-200 text-3xl text-[#505050] justify-center my-2 border-2"
                    type="text"
                    value={tache}
                    onChange={addTache}
                    placeholder="  Enter your task"></input>
                <button className="rounded-lg w-46 h-18 hover:bg-[#31e116] bg-green-700 text-[#3a0e0e] my-2 mx-2 border-2" onClick={addTaches} >Ajouter</button>
            </div>
            <ul className="flex flex-col items-center">
                {taches.map((item) =>
                    <li className="rounded-lg w-500 h-30 bg-[#d0d0d0] hover:bg-amber-200 text-[#1b1b1b] justify-center border-2 text-4xl py-8 my-1"
                        key={i++}>
                        <button className="m-0 p-0" onClick={deleto}>
                            ❌
                        </button>
                        {item}
                    </li>
                )}
            </ul>




        </div>
    )
}
export default ToDoList