import { useState } from "react";
import { useNavigate } from "react-router-dom";


function NavBar () {
    const navigate = useNavigate()
    const [input, setInput] = useState<string>('')

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        navigate(`/search?s=${input.trim()}`)
        setInput('')
    }

    return (
        <header className='grid grid-cols-4 text-center p-2'>
            <div className='col-span-3 bg-green-300 hover:cursor-pointer py-3' onClick={() => {
                navigate('/')
            }}>Home</div>
            <div className='bg-yellow-300 hover:cursor-pointer py-3' onClick={() => {
                navigate('/favorites')
            }}>Favorites</div>
            <form onSubmit= {handleSubmit}>
                <input id='search-value' value={input} onChange={(event) => setInput(event.target.value)} className='border mt-3 w-[350px] p-1 px-3 rounded-xl text-center' type="text" placeholder='Search for a recipe!'/>
            </form>
        </header>
    )
}

export default NavBar;