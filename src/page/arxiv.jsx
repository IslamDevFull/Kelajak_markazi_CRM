import { db } from "../db/db"
import { collection, onSnapshot } from "firebase/firestore"
import { useState, useEffect } from "react"

function Arxiv
() {
    const [allStudents, setAllStudents] = useState([])
    const [loading, setLoading] = useState([true])
    useEffect(() => {
        let refDB = collection(db, 'Kelajak')
        onSnapshot(refDB, (snapshot) => {
            const data = snapshot.docs.map((e) => {
                return {
                    id: e.id, ...e.data()

                }
            })
            setAllStudents(data)
            setLoading(false)
        })
    }, [])
    // console.log(allStudents)
    return (
        <div className="dushanba">
            <table>
                <thead>
                    <tr>
                        <th>Ismi</th>
                        <th>Familiyasi</th>
                        <th colSpan={2}>Tel-1</th>
                        <th colSpan={2}>Tel-2</th>
                        <th>Grupa</th>
                        <th>Narxi</th>
                        <th>Kelgan kuni</th>
                        <th>Izoh</th>
                        <th>To'lov</th>
                    </tr>
                </thead>
                <tbody>
                    
                    {
                        (loading)? <tr><td>Loading...</td></tr>:
                        allStudents.map((e) => {
                            return (
                                <tr key={e.id}>
                                    <td>{e.name}</td>
                                    <td>{e.lastName}</td>
                                    <td>{e.telephone_1}</td>
                                    <td>{e.telName_1}</td>
                                    <td>{e.telephone_2}</td>
                                    <td>{e.telName_2}</td>
                                    <td>{e.group}</td>
                                    <td>{e.price}</td>
                                    <td>{e.dayOne}</td>
                                    <td>{e.text}</td>
                                    <td style={(e.sum == 0)?{backgroundColor:'red',color:'white'}:{backgroundColor:'powderblue',color:'black'}}>{`${e.sum} sum`}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>

        </div>
    )
}

export default Arxiv

