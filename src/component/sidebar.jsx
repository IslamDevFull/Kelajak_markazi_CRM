import { Link } from "react-router-dom"

function Sidebar() {

  return (
    <nav>
        <Link to={'/addStudents'}>O'quvchi qo'shish</Link>
        <Link>Monitoring</Link>
        <Link to={'/'}>Jami o'quvchilar</Link>
        <Link to={'/dushanba'}>Dushanba</Link>
        <Link to={'/seshanba'}>Seshanba</Link>
        <Link to={'/chorshanba'}>Chorshanba</Link>
        <Link to={'/payshanba'}>Payshanba</Link>
        <Link to={'/juma'}>Juma</Link>
        <Link to={'/shanba'}>Shanba</Link>
        <Link to={'/arxiv'}>Arxiv</Link>
    </nav>
  )
}

export default Sidebar
