package com.example.pokedex.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.pokedex.model.Trainer;

public interface TrainerRepository extends MongoRepository<Trainer, Integer> {

    // Treinadores que possuem determinado Pokémon (usado ao excluir um Pokémon).
    List<Trainer> findByPokemonIdsContaining(Integer pokemonId);
}
