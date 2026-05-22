export default function Header() {
    return (
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          
          <h1 className="text-3xl font-bold text-blue-600">
            OLX Clone
          </h1>
  
          <div className="flex gap-2 w-[50%]">
            <input
              type="text"
              placeholder="Find Cars, Mobile Phones and more..."
              className="w-full border rounded-md px-4 py-2 outline-none"
            />
  
            <button className="bg-blue-600 text-white px-6 rounded-md">
              Search
            </button>
          </div>
  
        </div>
      </header>
    );
  }