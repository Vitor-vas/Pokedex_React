import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";

import useLocalStorage from "./hooks/useLocalStorage";
import { getSortValue } from "./utils/pokemon";
import {
  createPokemon,
  deletePokemon,
  getPokemons,
  getTrainers,
  getTypes,
  updatePokemon,
} from "./services/api";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";
import PokemonForm from "./components/PokemonForm";
import TrainersView from "./components/TrainersView";
import CompareTray from "./components/CompareTray";
import CompareModal from "./components/CompareModal";
import "./style/App.css";

export default function App() {
  const [pokemon, setPokemon] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [view, setView] = useState("pokedex");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [favorites, setFavorites] = useLocalStorage("pokedex-favorites", []);
  const [theme, setTheme] = useLocalStorage("pokedex-theme", "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    async function loadData() {
      try {
        const [pokemonsData, typesData, trainersData] = await Promise.all([
          getPokemons(),
          getTypes(),
          getTrainers(),
        ]);

        const sorted = [...pokemonsData].sort((a, b) => a.id - b.id);
        setPokemon(sorted);
        setTypes(typesData);
        setTrainers(trainersData);
        setSelectedId((current) => current ?? sorted[0]?.id ?? null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const availableTypes = useMemo(
    () => types.filter((type) => pokemon.some((item) => item.types.includes(type.name))),
    [pokemon, types]
  );

  const visiblePokemon = useMemo(() => {
    const query = search.trim().toLowerCase().replace("#", "");
    const isNumeric = /^\d+$/.test(query);

    const filtered = pokemon.filter((item) => {
      const matchesSearch =
        query === "" ||
        (isNumeric
          ? String(item.id).startsWith(String(Number(query)))
          : item.name.toLowerCase().includes(query));
      const matchesType =
        selectedType === "all" || item.types.includes(selectedType);
      const matchesFavorite = !favoritesOnly || favorites.includes(item.id);
      return matchesSearch && matchesType && matchesFavorite;
    });

    return filtered.sort((x, y) => {
      const vx = getSortValue(x, sortBy);
      const vy = getSortValue(y, sortBy);
      const result = typeof vx === "string" ? vx.localeCompare(vy) : vx - vy;
      return sortOrder === "asc" ? result : -result;
    });
  }, [pokemon, search, selectedType, favoritesOnly, favorites, sortBy, sortOrder]);

  const selectedPokemon = pokemon.find((item) => item.id === selectedId);
  const owners = trainers.filter((trainer) => trainer.pokemonIds.includes(selectedId));
  const comparePokemon = compareIds
    .map((id) => pokemon.find((item) => item.id === id))
    .filter(Boolean);

  const handleSelect = (id) => {
    setSelectedId(id);
    setDetailsOpen(true);
  };

  const handleToggleFavorite = (id) =>
    setFavorites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );

  const handleToggleCompare = (id) =>
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((c) => c !== id);
      return [...current, id].slice(-2);
    });

  const handleRandom = () => {
    if (visiblePokemon.length === 0) return;
    const random = visiblePokemon[Math.floor(Math.random() * visiblePokemon.length)];
    handleSelect(random.id);
  };

  const handleStep = (offset) => {
    if (visiblePokemon.length === 0) return;
    const index = visiblePokemon.findIndex((item) => item.id === selectedId);
    const next = (index + offset + visiblePokemon.length) % visiblePokemon.length;
    setSelectedId(visiblePokemon[index === -1 ? 0 : next].id);
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedType("all");
    setFavoritesOnly(false);
  };

  const handleSelectFromTrainer = (id) => {
    handleClearFilters();
    setView("pokedex");
    handleSelect(id);
  };

  const handleOpenCreate = () => {
    setEditing(null);
    setFormError("");
    setFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditing(item);
    setFormError("");
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    if (saving) return;
    setFormOpen(false);
    setEditing(null);
  };

  const handleSave = async (form) => {
    setSaving(true);
    setFormError("");

    try {
      if (editing) {
        const saved = await updatePokemon(editing.id, form);
        setPokemon((current) =>
          current.map((item) => (item.id === saved.id ? saved : item))
        );
        setSelectedId(saved.id);
      } else {
        const saved = await createPokemon(form);
        setPokemon((current) =>
          [...current, saved].sort((a, b) => a.id - b.id)
        );
        setSelectedId(saved.id);
      }

      setFormOpen(false);
      setEditing(null);
      setDetailsOpen(true);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Excluir ${item.name}?`)) return;

    try {
      await deletePokemon(item.id);
      const remaining = pokemon.filter((current) => current.id !== item.id);

      setPokemon(remaining);
      setCompareIds((current) => current.filter((id) => id !== item.id));
      setSelectedId((current) =>
        current === item.id ? remaining[0]?.id ?? null : current
      );
      setDetailsOpen(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <div className="app__frame">
          <div className="app__screen">
            <Header
              view={view}
              onChangeView={setView}
              shownCount={visiblePokemon.length}
              totalCount={pokemon.length}
              favoritesCount={favorites.length}
              theme={theme}
              onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
            />

            {error && <p className="app__error">{error}</p>}

            {loading ? (
              <p className="app__loading">Carregando dados da API...</p>
            ) : view === "pokedex" ? (
              <main className="layout">
                <section className="panel panel--list">
                  <SearchBar value={search} onChange={setSearch} />
                  <Filters
                    types={availableTypes}
                    selectedType={selectedType}
                    onSelectType={setSelectedType}
                    sortBy={sortBy}
                    onChangeSort={setSortBy}
                    sortOrder={sortOrder}
                    onToggleOrder={() =>
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    }
                    favoritesOnly={favoritesOnly}
                    onToggleFavoritesOnly={() => setFavoritesOnly(!favoritesOnly)}
                    onRandom={handleRandom}
                    canRandom={visiblePokemon.length > 0}
                    onCreate={handleOpenCreate}
                  />
                  <div className="panel__scroll">
                    <PokemonList
                      pokemon={visiblePokemon}
                      selectedId={selectedId}
                      favorites={favorites}
                      onSelect={handleSelect}
                      onToggleFavorite={handleToggleFavorite}
                      onClearFilters={handleClearFilters}
                    />
                  </div>
                </section>

                <PokemonDetails
                  pokemon={selectedPokemon}
                  owners={owners}
                  isFavorite={favorites.includes(selectedId)}
                  isComparing={compareIds.includes(selectedId)}
                  isOpen={detailsOpen}
                  onClose={() => setDetailsOpen(false)}
                  onPrev={() => handleStep(-1)}
                  onNext={() => handleStep(1)}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              </main>
            ) : (
              <TrainersView
                trainers={trainers}
                pokemon={pokemon}
                onSelectPokemon={handleSelectFromTrainer}
              />
            )}
          </div>
        </div>

        <CompareTray
          selected={comparePokemon}
          onRemove={handleToggleCompare}
          onClear={() => setCompareIds([])}
          onCompare={() => setShowCompare(true)}
        />
        <CompareModal
          pokemons={showCompare ? comparePokemon : []}
          onClose={() => setShowCompare(false)}
        />
        <PokemonForm
          key={`${formOpen}-${editing?.id ?? "new"}`}
          open={formOpen}
          pokemon={editing}
          types={types}
          saving={saving}
          error={formError}
          onClose={handleCloseForm}
          onSubmit={handleSave}
        />
      </div>
    </MotionConfig>
  );
}
