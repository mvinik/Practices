import Register from "./Register";
import Login from "./Login";
import { useEffect, useState } from "react";
import {
    Menu,
    MenuHandler,
    MenuList,
    MenuItem,
    Button,
} from "@material-tailwind/react";
import axios from "axios";
const Home = () => {

    const [homedata, setHomeData] = useState([])
    const user = localStorage.getItem('username')
    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("username")

    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:1337/api/products?populate=ProductImage')
                setHomeData(res.data.data)
                console.log("Home Data", res.data.data)
            } catch (error) {
                console.error(error.message)
            }

        }
        fetchData()

    }, [])
    return (
        <>
            <header className="bg-violet-600  "><nav > <ul className="flex h-20 items-center justify-between mx-4"><li><a href="/" className="text-3xl font-mono font-bold text-white">Vini's Portraits</a>
            </li>
                <li>
                    <Menu>
                        <MenuHandler>
                            <Button> {user ? (
                                <p>{user}</p>
                            ) : (<a href="/login" className="text-white"> Login</a>)
                            }</Button>
                        </MenuHandler>
                        <MenuList>
                            {user && (<MenuItem><button onClick={handleLogout}>Logout</button></MenuItem>)}
                            {/* <MenuItem>Menu Item 2</MenuItem>
                                <MenuItem>Menu Item 3</MenuItem> */}
                        </MenuList>
                    </Menu>
                </li>
                <li>  <a href="/register" className="text-white">Register</a></li></ul></nav></header>
            <div className="flex flex-col justify-ceter items-center">

                <p className="text-5xl  ">Welcome to Vini's Portraits</p>
                <div className=" flex flex-row mt-10">
                    {homedata?.map((home, index) => (
                        <div key={index} className=" ">
                            <div className="flex  flex-col py-5 px-5">
                                <div className="">
                                    <img className="w-60 h-50 object-cover" src={`http://localhost:1337${home.ProductImage[0].url}`} alt={home.Name} />
                                </div>
                                <h1>Name:{home.Name}</h1>
                                <h1>Price:${home.Price}</h1>
                                <h1>Details:{home.Details}</h1>
                                <button className="bg-green-900 text-white px-4 py-3">Add to Cart</button>
                            </div>

                        </div>
                    ))}
                </div>

            </div></>
    )
}
export default Home;

