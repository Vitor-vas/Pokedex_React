import { useState } from "react";
import { STATS } from "../utils/pokemon";
import { TYPE_COLORS } from "../utils/typeColors";
import "../style/PokemonForm.css";

const EMPTY_FORM = {
  name: "",
  hp: 50,
  attack: 50,
  defense: 50,
  specialAttack: 50,
  specialDefense: 50,
  speed: 50,
  types: [],
};

export default function PokemonForm({
  open,
  pokemon,
  types,
  saving,
  error,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(() =>
    pokemon ? { ...pokemon, types: [...pokemon.types] } : EMPTY_FORM
  );

  if (!open) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "name" ? value : Number(value),
    }));
  };

  const toggleType = (typeName) => {
    setForm((current) => ({
      ...current,
      types: current.types.includes(typeName)
        ? current.types.filter((type) => type !== typeName)
        : [...current.types, typeName],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: form.name.trim(),
      hp: form.hp,
      attack: form.attack,
      defense: form.defense,
      specialAttack: form.specialAttack,
      specialDefense: form.specialDefense,
      speed: form.speed,
      types: form.types,
    });
  };

  return (
    <div className="pokemon-form-backdrop" onClick={onClose}>
      <form
        className="pokemon-form"
        onClick={(event) => event.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h2>{pokemon ? "Editar Pokémon" : "Novo Pokémon"}</h2>

        <label className="pokemon-form__field">
          Nome
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <div className="pokemon-form__grid">
          {STATS.map((stat) => (
            <label key={stat.key} className="pokemon-form__field">
              {stat.label}
              <input
                type="number"
                name={stat.key}
                value={form[stat.key]}
                onChange={handleChange}
                min="0"
                required
              />
            </label>
          ))}
        </div>

        <div>
          <p className="pokemon-form__label">Tipos</p>
          <div className="pokemon-form__types">
            {types.map((type) => {
              const active = form.types.includes(type.name);

              return (
                <button
                  key={type.id}
                  type="button"
                  className={`pokemon-form__type ${active ? "is-active" : ""}`}
                  style={{ "--chip-color": TYPE_COLORS[type.name] }}
                  onClick={() => toggleType(type.name)}
                >
                  {type.name}
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="pokemon-form__error">{error}</p>}

        <div className="pokemon-form__actions">
          <button type="button" className="btn" onClick={onClose} disabled={saving}>
            Cancelar
          </button>
          <button
            type="submit"
            className="btn is-active"
            disabled={saving || form.types.length === 0}
          >
            {saving ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </div>
  );
}
