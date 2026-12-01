package com.example.pokedex.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.pokedex.model.Pokemon;

// MongoRepository já entrega findAll, findById, save, deleteById, existsById etc.
// Os métodos abaixo são "derived queries": o Spring monta a consulta pelo nome do método.
public interface PokemonRepository extends MongoRepository<Pokemon, Integer> {

    // Busca por nome (contém, sem diferenciar maiúsculas/minúsculas).
    List<Pokemon> findByNameContainingIgnoreCase(String name);

    // Pokémon que possuem o tipo informado (ex.: "Fire").
    List<Pokemon> findByTypesContaining(String type);

    // Combinação dos dois filtros.
    List<Pokemon> findByNameContainingIgnoreCaseAndTypesContaining(String name, String type);

    // Pokémon com o maior ID: usado para gerar o próximo ID no cadastro.
    Optional<Pokemon> findTopByOrderByIdDesc();
}
