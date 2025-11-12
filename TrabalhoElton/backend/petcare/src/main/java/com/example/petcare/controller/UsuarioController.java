package com.example.petcare.controller;

import com.example.petcare.model.Usuario;
import com.example.petcare.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UsuarioController {
    @Autowired
    private UsuarioService userService;

    @PostMapping
    public Usuario createUser(@RequestBody Usuario user) {
        return userService.save(user);
    }
}