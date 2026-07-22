import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
    return (
        <nav className="navbar">

            <h1>POSTMAN LITE</h1>

            <button
                className="theme-btn"
                onClick={toggleTheme}
            >
                {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>

        </nav>
    );
}

export default Navbar;