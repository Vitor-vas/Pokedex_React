# Banco de dados (MongoDB)

Banco: `pokedex` — Coleções: `pokemons`, `types`, `trainers`.

## Modelo dos documentos

**pokemons**
```json
{ "_id": 25, "name": "Pikachu", "hp": 35, "attack": 55, "defense": 30,
  "specialAttack": 50, "specialDefense": 40, "speed": 90, "types": ["Electric"] }
```

**types**
```json
{ "_id": 5, "name": "Electric" }
```

**trainers**
```json
{ "_id": 1, "name": "Ash", "badges": 9, "pokemonIds": [25, 3, 6, 9, 131, 143] }
```

Os tipos ficam embutidos (por nome) em cada Pokémon; os treinadores referenciam
os Pokémon pelos IDs.

## Como popular o banco

1. (Opcional) Regerar os arquivos: `python generate_seed.py`
2. Instale o [MongoDB Database Tools](https://www.mongodb.com/docs/database-tools/installation/installation/) (`mongoimport`).
3. Na pasta `database/`, rode (troque a URI pela sua):

```bash
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection pokemons --file seed/pokemons.json --jsonArray --drop
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection types    --file seed/types.json    --jsonArray --drop
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection trainers --file seed/trainers.json --jsonArray --drop
```

Alternativa sem instalar nada: no MongoDB Atlas (ou Compass), abra a coleção,
clique em **Add Data → Import JSON** e escolha o arquivo correspondente.

> Não escreva a URI com a senha em arquivos versionados. Use o `.env`.
