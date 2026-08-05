import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggseition, setSuggseition] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const handlSearchClick = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggseition([]);
  };

  useEffect(() => {
    const feachsuggseition = async () => {
      if (!searchTerm.trim()) {
        setSuggseition([]);
        return;
      }
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`,
        );
        const data = await res.json();
        setSuggseition(data.products.slice(0, 6) || []);
      } catch (error) {
        console.error("Search error: " + error);
        setSuggseition([]);
      }
    };

    const debonuce = setTimeout(() => {
      feachsuggseition();
    }, 300);
    return () => clearTimeout(debonuce);
  }, [searchTerm]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSuggseition([]);
  },[location]);

return (
  <div className="relative w-full">
    <form
      onSubmit={handlSearchClick}
      className="flex h-10 bg-white rounded-full shadow-md overflow-hidden "
    >
      <input
        type="text"
        placeholder="Search for products..."
        className="flex-1 rounded-l-full px-6 outline-none text-[15px] bg-white  text-black"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button
        className="w-[70px] rounded-r-full bg-[#1E63F3] text-white flex items-center justify-center hover:bg-blue-700 duration-300"
      >
        <FaSearch />
      </button>
    </form>

    {suggseition.length > 0 && (
      <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl overflow-hidden z-50">

        {suggseition.map((item) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
          >
            <div className="flex items-center gap-3 p-3 hover:bg-gray-100">

              <img
                src={item.thumbnail}
                className="w-14 h-14 rounded-lg object-cover"
              />

              <span>{item.title}</span>

            </div>
          </Link>
        ))}

      </div>
    )}
  </div>
);
}

export default Search;
