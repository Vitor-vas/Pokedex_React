package com.example.pokedex.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.pokedex.model.Pokemon;
import com.example.pokedex.service.PokemonService;

@RestController
@RequestMapping("/api/pokemons")
public class PokemonController {

    private final PokemonService service;

    public PokemonController(PokemonService service) {
        this.service = service;
    }

    // GET /api/pokemons  (opcional: ?name=char  e/ou  ?type=Fire)
    @GetMapping
    public List<Pokemon> list(
            @RequestParam(name = "name", required = false) String name,
            @RequestParam(name = "type", required = false) String type) {
        return service.findAll(name, type);
    }

    // GET /api/pokemons/25
    @GetMapping("/{id}")
    public Pokemon get(@PathVariable("id") Integer id) {
        return service.findById(id);
    }

    // POST /api/pokemons  -> 201 Created + Location
    @PostMapping
    public ResponseEntity<Pokemon> create(@RequestBody Pokemon pokemon) {
        Pokemon saved = service.create(pokemon);
        return ResponseEntity.created(URI.create("/api/pokemons/" + saved.getId())).body(saved);
    }

    // PUT /api/pokemons/25
    @PutMapping("/{id}")
    public Pokemon update(@PathVariable("id") Integer id, @RequestBody Pokemon pokemon) {
        return service.update(id, pokemon);
    }

    // DELETE /api/pokemons/25  -> 204 No Content
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
