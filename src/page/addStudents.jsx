import { db } from '../db/db'
import { useState, useEffect } from 'react'
import { collection, addDoc } from 'firebase/firestore'
import Swal from 'sweetalert2'

function AddStudents() {
    const [userName, setUserName] = useState('')
    const [userLastName, setUserLastName] = useState('')
    const [userSurName, setUserSurName] = useState('')
    const [userAge, setUserAge] = useState('')
    const [userSchool, setUserSchool] = useState('')
    const [userClass, setUserClass] = useState('')
    const [userTelephone_1, setUserTelephone_1] = useState('')
    const [userTelephone_2, setUserTelephone_2] = useState('')
    const [userTelName_1, setUserTelName_1] = useState('')
    const [userTelName_2, setUserTelName_2] = useState('')
    const [userGroup, setUserGroup] = useState('')
    const [dushanba, setDushanba] = useState(false)
    const [seshanba, setSeshanba] = useState(false)
    const [chorshanba, setChorshanba] = useState(false)
    const [payshanba, setPayshanba] = useState(false)
    const [juma, setJuma] = useState(false)
    const [shanba, setShanba] = useState(false)
    const [userPrice, setUserPrice] = useState(0)
    const [usersum, setUserSum] = useState(0)
    const [userText, setUserText] = useState('')
    async function addStudents() {
        const refDB = collection(db, 'Kelajak');
        const date = new Date().toISOString().split('T')[0];
        if (
            userName == '' ||
            userLastName == '' ||
            userSchool == '' ||
            userClass == ''
        ) {
            Swal.fire({
                icon: "error",
                title: "Iltimos malumotlarni kiriting",
            });
        }
        else {
            await addDoc(refDB, {
                name: userName,
                lastName: userLastName,
                surName: userSurName,
                age: Number(userAge),
                school: userSchool,
                class: userClass,
                telephone_1: Number(userTelephone_1),
                telephone_2: Number(userTelephone_2),
                telName_1: userTelName_1,
                telName_2: userTelName_2,
                group: userGroup,
                day: {
                    du: dushanba,
                    se: seshanba,
                    ch: chorshanba,
                    pa: payshanba,
                    ju: juma,
                    sh: shanba,
                },
                price: Number(userPrice),
                sum: Number(usersum),
                dayOne: date,
                text: userText,
            })
        }
        // console.log(date)
        setUserName('')
        setUserLastName('')
        setUserSurName('')
        setUserAge('')
        setUserSchool('')
        setUserClass('')
        setUserTelephone_1('')
        setUserTelephone_2('')
        setUserTelName_1('')
        setUserTelName_2('')
        setUserGroup('')
        setDushanba(false)
        setSeshanba(false)
        setChorshanba(false)
        setPayshanba(false)
        setJuma(false)
        setShanba(false)
        setUserPrice(0)
        setUserSum(0)
        setUserText('')
    }
    // useEffect(() => {
    // console.log(dushanba)
    // console.log(seshanba)
    // console.log(chorshanba)
    // console.log(payshanba)
    // console.log(juma)
    // console.log(shanba)
    // }, [shanba])
    return (
        <>
            <h1>O'quvchi qo'shish</h1>
            <div className="form">
                <label htmlFor="fami">Familiyasi</label>
                <input type="text" id="fami" value={userLastName} onChange={(e) => { setUserLastName(e.target.value) }} />
                <label htmlFor="ism">Ismi</label>
                <input type="text" id="ism" value={userName} onChange={(e) => { setUserName(e.target.value) }} />
                <label htmlFor="otaIsm">Ochesvo</label>
                <input type="text" id="otaIsm" value={userSurName} onChange={(e) => { setUserSurName(e.target.value) }} />
                <label htmlFor="age">Tug'ulgan yil</label>
                <input type="number" id="age" value={userAge} onChange={(e) => { setUserAge(e.target.value) }} />
                <label htmlFor="maktab">Maktabi</label>
                <input type="text" id="maktab" value={userSchool} onChange={(e) => { setUserSchool(e.target.value) }} />
                <label htmlFor="sinif">Sinifi</label>
                <input type="text" id="sinif" value={userClass} onChange={(e) => { setUserClass(e.target.value) }} />
                <label htmlFor="tel1">Telefon 1</label>
                <input style={{ display: 'inline-block', width: '70%' }} type="tel" id="tel1" value={userTelephone_1} onChange={(e) => { setUserTelephone_1(e.target.value) }} />
                <input style={{ display: 'inline-block', width: '30%' }} type="text" list='oila' value={userTelName_1} onChange={(e) => { setUserTelName_1(e.target.value) }} />
                <label htmlFor="tel2">Telefon 2</label>
                <input style={{ display: 'inline-block', width: '70%' }} type="tel" id="tel2" value={userTelephone_2} onChange={(e) => { setUserTelephone_2(e.target.value) }} />
                <input style={{ display: 'inline-block', width: '30%' }} type="text" list='oila' value={userTelName_2} onChange={(e) => { setUserTelName_2(e.target.value) }} />
                <label htmlFor="kurslar">Kurs</label>
                <input type="text" id="kurslar" list="kurs" value={userGroup} onChange={(e) => { setUserGroup(e.target.value) }} />
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={dushanba} onChange={() => { (!dushanba) ? setDushanba(true) : setDushanba(false) }} id="dushanba" style={{ width: 'auto' }} />
                        <label htmlFor="dushanba">Dushanba</label>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={payshanba} onChange={() => { (!payshanba) ? setPayshanba(true) : setPayshanba(false) }} id="payshanba" style={{ width: 'auto' }} />
                        <label htmlFor="payshanba">Payshanba</label>
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={seshanba} onChange={() => { (!seshanba) ? setSeshanba(true) : setSeshanba(false) }} id="seshanba" style={{ width: 'auto' }} />
                        <label htmlFor="seshanba">Seshanba</label>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={juma} onChange={() => { (!juma) ? setJuma(true) : setJuma(false) }} id="juma" style={{ width: 'auto' }} />
                        <label htmlFor="juma">Juma</label>
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={chorshanba} onChange={() => { (!chorshanba) ? setChorshanba(true) : setChorshanba(false) }} id="chorshanba" style={{ width: 'auto' }} />
                        <label htmlFor="chorshanba">Chorshanba</label>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'start', gap: '5px' }}>
                        <input type="checkbox" checked={shanba} onChange={() => { (!shanba) ? setShanba(true) : setShanba(false) }} id="shanba" style={{ width: 'auto' }} />
                        <label htmlFor="shanba">Shanba</label>
                    </div>
                </div>
                <label htmlFor="narxlar">Kelishilgan narx</label>
                <input type="number" id="narxlar" list="narx" value={userPrice} onChange={(e) => { setUserPrice(e.target.value) }} />
                <label htmlFor="tolov">Oldindan to'lov</label>
                <input type="number" id="tolov" list="narx" value={usersum} onChange={(e) => { setUserSum(e.target.value) }} />
                <label htmlFor="izohlar">Izoh</label>
                <textarea type="text" value={userText} id="izohlar" onChange={(e) => { setUserText(e.target.value) }} />
                <button onClick={() => {
                    addStudents()
                }}>Qo'shish</button>

                <datalist id="kurs">
                    <option value="Kompyuter savodxonligi" />
                    <option value="Frontend" />
                    <option value="Python" />
                    <option value="AI" />
                </datalist>

                <datalist id="narx">
                    <option value="0" />
                    <option value="100" />
                    <option value="200" />
                    <option value="300" />
                    <option value="400" />
                    <option value="500" />
                </datalist>
                <datalist id="oila">
                    <option value="Bobo" />
                    <option value="Bibi" />
                    <option value="Ota" />
                    <option value="Ona" />
                    <option value="Aka" />
                    <option value="Apa" />
                    <option value="O'zi" />
                    <option value="Uka" />
                    <option value="Amak" />
                    <option value="Amba" />
                    <option value="Tog'" />
                    <option value="Xola" />
                </datalist>
            </div>
        </>
    )
}

export default AddStudents
