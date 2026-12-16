import { db } from "../db/db"
import { collection, onSnapshot } from "firebase/firestore"
import { useState, useEffect } from "react"

function AllStudents() {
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
        <div className="allStudents">
            <table>
                <thead>
                    <tr>
                        <th>Ismi</th>
                        <th>Familiyasi</th>
                        <th>Otasi ismi</th>
                        <th>Yili</th>
                        <th>Yoshi</th>
                        <th>Maktab</th>
                        <th>Sinif</th>
                        <th colSpan={2}>Tel-1</th>
                        <th colSpan={2}>Tel-2</th>
                        <th>Grupa</th>
                        <th>Narxi</th>
                        <th>Kelgan kuni</th>
                        <th colSpan={6}>Hafta</th>
                        <th>To'lov</th>
                        <th>Izoh</th>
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
                                    <td>{e.surName}</td>
                                    <td>{e.age}</td>
                                    <td>{2026 - e.age}</td>
                                    <td>{e.school}</td>
                                    <td>{e.class}</td>
                                    <td>{e.telephone_1}</td>
                                    <td>{e.telName_1}</td>
                                    <td>{e.telephone_2}</td>
                                    <td>{e.telName_2}</td>
                                    <td>{e.group}</td>
                                    <td>{e.price}</td>
                                    <td>{e.dayOne}</td>
                                    <td style={(e.day.du)?{backgroundColor:'yellowGreen'}:{}}>DU</td>
                                    <td style={(e.day.se)?{backgroundColor:'yellowGreen'}:{}}>SE</td>
                                    <td style={(e.day.ch)?{backgroundColor:'yellowGreen'}:{}}>CH</td>
                                    <td style={(e.day.pa)?{backgroundColor:'yellowGreen'}:{}}>PA</td>
                                    <td style={(e.day.ju)?{backgroundColor:'yellowGreen'}:{}}>JU</td>
                                    <td style={(e.day.sh)?{backgroundColor:'yellowGreen'}:{}}>SH</td>
                                    <td style={(e.sum == 0)?{backgroundColor:'red',color:'white'}:{backgroundColor:'yellowGreen',color:'black'}}>{`${e.sum} sum`}</td>
                                    <td>{e.text}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>

        </div>
    )
}

export default AllStudents
