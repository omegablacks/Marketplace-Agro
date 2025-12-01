package com.jezael.agro.controller;

import com.jezael.agro.dto.AuthResponse;
import com.jezael.agro.dto.LoginRequest;
import com.jezael.agro.dto.RegisterRequest;
import com.jezael.agro.entity.User;
import com.jezael.agro.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {

        // 1. Verificar si el correo ya existe
        Optional<User> existing = userRepository.findByEmail(request.getEmail());
        if (existing.isPresent()) {
            return ResponseEntity.badRequest().body(
                    AuthResponse.builder()
                            .success(false)
                            .message("El correo ya está registrado")
                            .build()
            );
        }

        // 2. Crear usuario
        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword()) // texto plano (para prototipo)
                .userType(request.getUserType())
                .build();

        User saved = userRepository.save(user);

        return ResponseEntity.ok(
                AuthResponse.builder()
                        .success(true)
                        .message("Usuario registrado correctamente")
                        .userId(saved.getId())
                        .firstName(saved.getFirstName())
                        .lastName(saved.getLastName())
                        .userType(saved.getUserType())
                        .build()
        );
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(
                    AuthResponse.builder()
                            .success(false)
                            .message("Usuario o contraseña incorrectos")
                            .build()
            );
        }

        User user = userOpt.get();

        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(401).body(
                    AuthResponse.builder()
                            .success(false)
                            .message("Usuario o contraseña incorrectos")
                            .build()
            );
        }

        return ResponseEntity.ok(
                AuthResponse.builder()
                        .success(true)
                        .message("Login exitoso")
                        .userId(user.getId())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .userType(user.getUserType())
                        .build()
        );
    }
}
