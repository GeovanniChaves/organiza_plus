package com.organizaplus.organiza_plus.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.organizaplus.organiza_plus.entity.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

}