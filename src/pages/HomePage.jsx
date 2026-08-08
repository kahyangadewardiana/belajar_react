import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function Charactercard({ character }) {
  return (
    <li>
      <Link
        to={`/character/${character.id}`}
        className="block bg-white p-4 rounded-lg shadow hover:shadow-lg hover:scale-105 transition"
      >
        <img
          className="rounded-lg w-full"
          src={character.image}
          alt={character.name}
        />

        <h2 className="text-xl font-bold text-gray-800 mt-2">
          {character.name}
        </h2>

        <p className="text-gray-700">
          Status: {character.status}
        </p>
      </Link>
    </li>
  );
}

function HomePage() {
  const [searchText, setSearchText] = useState("");

  const { data, loading, error } = useFetch(
    "https://rickandmortyapi.com/api/character"
  );

  const characters = data?.results || [];

  const filteredCharacter = characters.filter((character) =>
    character.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <div>
      <input
        className="block max-w-md w-full mx-auto mt-8 border p-2 rounded"
        type="text"
        placeholder="Cari karakter..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {loading && <p>loading...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {filteredCharacter.map((character) => (
            <Charactercard
              key={character.id}
              character={character}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default HomePage;