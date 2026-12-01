package com.example.pokedex.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pokedex.model.Trainer;
import com.example.pokedex.service.TrainerService;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    private final TrainerService service;

    public TrainerController(TrainerService service) {
        this.service = service;
    }

    // GET /api/trainers
    @GetMapping
    public List<Trainer> list() {
        return service.findAll();
    }

    // GET /api/trainers/1
    @GetMapping("/{id}")
    public Trainer get(@PathVariable("id") Integer id) {
        return service.findById(id);
    }
}
