import { db } from "../db/db"
import { collection, onSnapshot,addDoc } from "firebase/firestore"
import { useState, useEffect } from "react"
import { MdArchive } from "react-icons/md";

function Dushanba() {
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
            const du = data.filter((e) => {
                return e.day.du === true;
            })
            setAllStudents(du)
            setLoading(false)
        })
        // console.log(du)
    }, [])
    function Archive(e){
        let refDB = collection(db, 'Arxiv')
        console.log(e)
        // addDoc(refDB,e)
    }
    return (
        <div className="hafta">
            <h2>Dushanba</h2>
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
                        <th colSpan={6}>Hafta</th>
                        <th>Izoh</th>
                        <th>To'lov</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        (loading) ? <tr><td>Loading...</td></tr> :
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
                                        <td style={(e.day.du) ? { backgroundColor: 'yellowGreen' } : {}}>DU</td>
                                        <td style={(e.day.se) ? { backgroundColor: 'yellowGreen' } : {}}>SE</td>
                                        <td style={(e.day.ch) ? { backgroundColor: 'yellowGreen' } : {}}>CH</td>
                                        <td style={(e.day.pa) ? { backgroundColor: 'yellowGreen' } : {}}>PA</td>
                                        <td style={(e.day.ju) ? { backgroundColor: 'yellowGreen' } : {}}>JU</td>
                                        <td style={(e.day.sh) ? { backgroundColor: 'yellowGreen' } : {}}>SH</td>
                                        <td>{e.text}</td>
                                        <td style={(e.sum == 0) ? { backgroundColor: 'red', color: 'white' } : { backgroundColor: 'yellowGreen', color: 'black' }}>{`${e.sum} sum`}</td>
                                        <td><MdArchive onClick={()=>{
                                                Archive(e)
                                        }} /></td>
                                    </tr>
                                )
                            })
                    }
                </tbody>
            </table>

        </div>
    )
}

export default Dushanba
