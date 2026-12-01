# Pokédex React + Spring Boot + MongoDB

Pokédex da Atividade 03 integrada a um backend Spring Boot que lê e grava os dados no MongoDB.

O frontend não usa mais o `pokedex-data.json` diretamente. O fluxo da aplicação é:

```text
React -> Spring Boot -> MongoDB
```

## Estrutura

```text
pokedex/
├── backend/
│   └── pokedex-api/        # API Spring Boot
├── database/
│   ├── generate_seed.py    # gera os JSON a partir do Script_Pokedex.sql
│   ├── seed/               # arquivos para importar no MongoDB
│   └── Script_Pokedex.sql  # script original com os dados
├── frontend/               # React + Vite
├── .env.example
└── README.md
```

## Requisitos

- Java 25
- Maven 3.9+ (ou usar o `mvnw` do projeto)
- Node.js 20.19+ ou 22.12+
- Uma conta no MongoDB Atlas ou um MongoDB acessível

## Configuração do MongoDB

1. Copie o arquivo `.env.example` para `.env` na raiz do projeto.
2. Preencha a string de conexão do MongoDB Atlas:

```properties
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net
MONGODB_DATABASE=pokedex
```

3. No MongoDB Atlas, libere o IP da máquina em **Network Access** e crie um usuário com acesso ao banco em **Database Access**.

O arquivo `.env` está no `.gitignore` e não deve ser enviado ao GitHub.

### Popular o banco

Os arquivos em `database/seed/` já estão prontos. Com o MongoDB Database Tools instalado, execute dentro da pasta `database/`:

```bash
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection pokemons --file seed/pokemons.json --jsonArray --drop
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection types    --file seed/types.json    --jsonArray --drop
mongoimport --uri "SUA_MONGODB_URI" --db pokedex --collection trainers --file seed/trainers.json --jsonArray --drop
```

Também é possível importar os arquivos pelo MongoDB Atlas ou pelo MongoDB Compass.

## Executar o backend

```bash
cd backend/pokedex-api
mvn spring-boot:run
```

A API fica disponível em `http://localhost:8080`.

O backend lê o `.env` da raiz do projeto automaticamente. Se preferir, defina as variáveis de ambiente no sistema:

```powershell
$env:MONGODB_URI="sua-uri"
$env:MONGODB_DATABASE="pokedex"
mvn spring-boot:run
```

## Executar o frontend

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

Por padrão o frontend usa `http://localhost:8080`. Para apontar para outra URL, defina `VITE_API_URL` antes de iniciar:

```bash
VITE_API_URL=http://localhost:8080 npm run dev
```

## Endpoints da API

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/api/pokemons` | Lista todos os Pokémon |
| GET | `/api/pokemons/{id}` | Busca um Pokémon pelo ID |
| POST | `/api/pokemons` | Cadastra um Pokémon |
| PUT | `/api/pokemons/{id}` | Atualiza um Pokémon |
| DELETE | `/api/pokemons/{id}` | Remove um Pokémon |
| GET | `/api/types` | Lista os tipos |
| GET | `/api/trainers` | Lista os treinadores |
| GET | `/api/trainers/{id}` | Busca um treinador pelo ID |

Filtros opcionais na listagem:

```text
GET /api/pokemons?name=pika
GET /api/pokemons?type=Electric
GET /api/pokemons?name=pika&type=Electric
```

Exemplo de documento na coleção `pokemons`:

```json
{
  "_id": 25,
  "name": "Pikachu",
  "hp": 35,
  "attack": 55,
  "defense": 40,
  "specialAttack": 50,
  "specialDefense": 50,
  "speed": 90,
  "types": ["Electric"]
}
```

## Funcionalidades da interface

- Listagem dos Pokémon vindos da API
- Pesquisa por nome ou ID
- Filtro por tipo
- Detalhes com atributos, total e treinadores
- Favoritos, ordenação, tema escuro e comparação
- Cadastro de Pokémon com formulário
- Edição de Pokémon pelo painel de detalhes
- Exclusão de Pokémon pelo painel de detalhes

## Solução de problemas

- **Erro de conexão com o MongoDB:** confira a URI no `.env`, a senha do usuário e a lista de IPs liberados no Atlas.
- **Erro de CORS no navegador:** o backend libera `http://localhost:5173` por padrão. Para outra origem, defina `CORS_ALLOWED_ORIGINS`.
- **Porta 8080 ocupada:** finalize o processo que está usando a porta ou rode o backend com `mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8081` e ajuste `VITE_API_URL`.
