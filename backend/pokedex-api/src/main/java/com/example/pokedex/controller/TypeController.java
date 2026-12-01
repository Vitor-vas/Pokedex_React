package com.example.pokedex.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pokedex.model.Type;
import com.example.pokedex.service.TypeService;

@RestController
@RequestMapping("/api/types")
public class TypeController {

    private final TypeService service;

    public TypeController(TypeService service) {
        this.service = service;
    }

    // GET /api/types
    @GetMapping
    public List<Type> list() {
        return service.findAll();
    }
}
