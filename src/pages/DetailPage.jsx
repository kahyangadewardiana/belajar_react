import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function DetailPage() {
  const { id } = useParams();

  const { data: character, loading, error } = useFetch(
    `https://rickandmortyapi.com/api/character/${id}`
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-2">
      <h1 className="text-3xl font-bold text-white">{character.name}</h1>

      <img
        className="rounded-lg w-full"
        src={character.image}
        alt={character.name}
      />

      <p className="text-lg text-gray-300">
        Status: {character.status}
      </p>

      <p className="text-lg text-gray-300">
        Species: {character.species}
      </p>

      <p className="text-lg text-gray-300">
        Gender: {character.gender}
      </p>

      <p className="text-lg text-gray-300">
        Origin: {character.origin.name}
      </p>

      <p className="text-lg text-gray-300">
        Location: {character.location.name}
      </p>
    </div>
  );
}

export default DetailPage;