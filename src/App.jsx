

import "./App.css"
import Sinistra from "./sinistra/sinistra"
import { useEffect, useState } from "react"

const api = "https://strive-benchmark.herokuapp.com/api/jobs?company_name=PlaytestCloud"

const roba = () => {

    const [dati, setDati] = useState([])

    useEffect(() => {
        fetch(api)
            .then((res) => res.json())
            .then((json) => {
                console.log(json)
                setDati(json.data)
            })
            .catch((err) => console.log("Errore:", err))
    }, [])

    return (
        <div>
            <div className="Banner">
                <h2>Libri</h2>
                <input
                    placeholder="cerca qui il tuo libro"
                    className="ricerca"
                ></input>

            </div>

            <Sinistra />
            <div className="lista">
                {dati.map((lavoro)=>
                <div key={lavoro._id} className="card-lavoro" >
                    <h3>{lavoro.title}</h3>
                    <p>{lavoro.company_name}</p>
                    <p>{lavoro.category}-{lavoro.job_type}</p>
                </div>
                
                )}

            </div>
        </div>
    )
}
export default roba
