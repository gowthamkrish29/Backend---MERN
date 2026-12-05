import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>

    <div className="bg-red-500 flex justify-between p-5">
        <div className="mx-5 font-bold">
            USEMEMO PROCESS
        </div>

        <div className="mx-5 font-bold flex gap-10">

            <Link to="/" element="memo">Memo</Link>
            <Link to="/employee" element="employee">Employee</Link>
            <Link to="/product" element="product">Product</Link>
            <Link to="/user" element="user">User</Link>

        </div>
    </div>

    </>
  )
}

export default Navbar