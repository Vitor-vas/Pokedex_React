"""
Converte os dados da Pokédex (Atividade 03) para documentos do MongoDB.

Uso (a partir da pasta database/):
    python generate_seed.py

Gera em database/seed/:
    pokemons.json  -> coleção "pokemons"
    types.json     -> coleção "types"
    trainers.json  -> coleção "trainers"

Observação: o campo "_id" recebe o número do Pokémon/tipo/treinador. O Spring Data
MongoDB mapeia automaticamente o atributo "id" da classe Java para o "_id" do documento.
"""
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
SOURCE = BASE.parent / "frontend" / "src" / "data" / "pokedex-data.json"
OUT = BASE / "seed"

data = json.loads(SOURCE.read_text(encoding="utf-8"))
type_by_id = {t["id"]: t["name"] for t in data["types"]}

pokemons = [
    {
        "_id": p["id"],
        "name": p["name"],
        "hp": p["stats"]["hp"],
        "attack": p["stats"]["attack"],
        "defense": p["stats"]["defense"],
        "specialAttack": p["stats"]["specialAttack"],
        "specialDefense": p["stats"]["specialDefense"],
        "speed": p["stats"]["speed"],
        "types": [t["name"] for t in p["types"]],
    }
    for p in data["pokemon"]
]

types = [{"_id": t["id"], "name": t["name"]} for t in data["types"]]

trainers = [
    {
        "_id": t["id"],
        "name": t["name"],
        "badges": t["badges"],
        "pokemonIds": t["pokemonIds"],
    }
    for t in data["trainers"]
]

OUT.mkdir(exist_ok=True)
for name, docs in (("pokemons", pokemons), ("types", types), ("trainers", trainers)):
    (OUT / f"{name}.json").write_text(
        json.dumps(docs, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"{name}.json: {len(docs)} documentos")
