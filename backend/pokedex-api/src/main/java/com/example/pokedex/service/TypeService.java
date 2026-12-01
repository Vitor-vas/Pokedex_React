package com.example.pokedex.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.pokedex.model.Type;
import com.example.pokedex.repository.TypeRepository;

@Service
public class TypeService {

    private final TypeRepository typeRepository;

    public TypeService(TypeRepository typeRepository) {
        this.typeRepository = typeRepository;
    }

    public List<Type> findAll() {
        return typeRepository.findAll();
    }
}
