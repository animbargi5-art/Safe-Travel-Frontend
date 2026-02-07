function Header() {
    return (
      <header className="w-full bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-white">
            Safe Travel ✈️
          </h1>
  
          <nav className="text-gray-400 text-sm">
            <span className="hover:text-white cursor-pointer">
              Flights
            </span>
          </nav>
        </div>
      </header>
    );
  }
  
  export default Header;
  