package com.example.petcare.controller;

import com.example.petcare.model.Pet;
import com.example.petcare.model.Usuario;
import com.example.petcare.repository.UsuarioRepository;
import com.example.petcare.service.PetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pets")
public class PetController {
    @Autowired
    private PetService petService;
    @Autowired
    private UsuarioRepository userRepository;

    @PostMapping
    public Pet createPet(@RequestBody Pet pet, @RequestParam Long userId) {
        Usuario user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        pet.setUser(user);
        return petService.save(pet);
    }
}