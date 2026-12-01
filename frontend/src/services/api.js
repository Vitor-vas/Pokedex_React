const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.message || "Não foi possível acessar a API.");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getPokemons() {
  return request("/api/pokemons");
}

export function getTypes() {
  return request("/api/types");
}

export function getTrainers() {
  return request("/api/trainers");
}

export function createPokemon(pokemon) {
  return request("/api/pokemons", {
    method: "POST",
    body: JSON.stringify(pokemon),
  });
}

export function updatePokemon(id, pokemon) {
  return request(`/api/pokemons/${id}`, {
    method: "PUT",
    body: JSON.stringify(pokemon),
  });
}

export function deletePokemon(id) {
  return request(`/api/pokemons/${id}`, {
    method: "DELETE",
  });
}
