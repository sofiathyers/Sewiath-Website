export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="container-custom pt-20 pb-4">
      <input
        type="text"
        placeholder="🔍 Rechercher un produit... (ex: ruffle, bonnet, dress)"
        className="w-full p-4 border border-warm-fog rounded-2xl focus:outline-none focus:border-soldier-green transition bg-white"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  )
}