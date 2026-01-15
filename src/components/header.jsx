
function Header() {

    return (
        <header className="bg-blue-950 p-5 flex items-center justify-between text-white">
            <h1 className="text-xl font-bold font-sans">Huddle.APP</h1>
            <p>Build community &amp; connection with the world</p>
            <button className="bg-blue-500 p-3 rounded-md cursor-pointer">Log Out</button>
        </header>

    )
}

export default Header;