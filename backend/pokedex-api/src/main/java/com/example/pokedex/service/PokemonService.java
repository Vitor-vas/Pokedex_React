package com.example.pokedex.service;

import java.util.List;
import java.util.stream.Stream;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.pokedex.model.Pokemon;
import com.example.pokedex.model.Trainer;
import com.example.pokedex.repository.PokemonRepository;
import com.example.pokedex.repository.TrainerRepository;

@Service
public class PokemonService {

    private final PokemonRepository pokemonRepository;
    private final TrainerRepository trainerRepository;

    public PokemonService(PokemonRepository pokemonRepository, TrainerRepository trainerRepository) {
        this.pokemonRepository = pokemonRepository;
        this.trainerRepository = trainerRepository;
    }

    // Lista todos; se vier "name" e/ou "type", filtra (desafio opcional da atividade).
    public List<Pokemon> findAll(String name, String type) {
        boolean hasName = name != null && !name.isBlank();
        boolean hasType = type != null && !type.isBlank();

        if (hasName && hasType) {
            return pokemonRepository.findByNameContainingIgnoreCaseAndTypesContaining(name.trim(), type.trim());
        }
        if (hasName) {
            return pokemonRepository.findByNameContainingIgnoreCase(name.trim());
        }
        if (hasType) {
            return pokemonRepository.findByTypesContaining(type.trim());
        }
        return pokemonRepository.findAll();
    }

    public Pokemon findById(Integer id) {
        return pokemonRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Pokémon não encontrado: " + id));
    }

    public Pokemon create(Pokemon pokemon) {
        validate(pokemon);

        if (pokemon.getId() == null) {
            // Sem ID no corpo: usa o próximo número depois do maior existente.
            int nextId = pokemonRepository.findTopByOrderByIdDesc()
                    .map(last -> last.getId() + 1)
                    .orElse(1);
            pokemon.setId(nextId);
        } else if (pokemonRepository.existsById(pokemon.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Já existe um Pokémon com o ID " + pokemon.getId());
        }
        return pokemonRepository.save(pokemon);
    }

    public Pokemon update(Integer id, Pokemon pokemon) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pokémon não encontrado: " + id);
        }
        validate(pokemon);
        // O ID da URL manda: evita atualizar outro documento por engano.
        pokemon.setId(id);
        return pokemonRepository.save(pokemon);
    }

    public void delete(Integer id) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pokémon não encontrado: " + id);
        }
        pokemonRepository.deleteById(id);

        // Mantém a consistência: tira o Pokémon excluído da lista de cada treinador.
        for (Trainer trainer : trainerRepository.findByPokemonIdsContaining(id)) {
            trainer.getPokemonIds().removeIf(pokemonId -> pokemonId.equals(id));
            trainerRepository.save(trainer);
        }
    }

    // Regras básicas: nome preenchido, atributos numéricos >= 0 e ao menos um tipo.
    private void validate(Pokemon pokemon) {
        if (pokemon.getName() == null || pokemon.getName().isBlank()) {
            throw badRequest("O nome é obrigatório.");
        }
        pokemon.setName(pokemon.getName().trim());

        boolean statsOk = Stream.of(
                pokemon.getHp(), pokemon.getAttack(), pokemon.getDefense(),
                pokemon.getSpecialAttack(), pokemon.getSpecialDefense(), pokemon.getSpeed())
                .allMatch(value -> value != null && value >= 0);
        if (!statsOk) {
            throw badRequest("Todos os atributos (hp, attack, defense, specialAttack, "
                    + "specialDefense, speed) são obrigatórios e não podem ser negativos.");
        }

        if (pokemon.getTypes() == null || pokemon.getTypes().isEmpty()) {
            throw badRequest("Informe ao menos um tipo.");
        }
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
