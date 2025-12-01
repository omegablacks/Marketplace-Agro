package com.jezael.agro.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;   // Nombre

    @Column(nullable = false)
    private String lastName;    // Apellido

    @Column(nullable = false, unique = true)
    private String email;       // Correo

    @Column(nullable = false)
    private String password;    // Para hoy: texto plano (no recomendado en producción)

    @Column(nullable = false)
    private String userType;    // Productor / Comprador / Administrador
}
