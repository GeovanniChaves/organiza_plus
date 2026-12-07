package com.organizaplus.organiza_plus.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.organizaplus.organiza_plus.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    List<Cliente> findAllByUsuarioId(Long usuarioId);

    Optional<Cliente> findByIdAndUsuarioId(Long id, Long usuarioId);

    boolean existsByIdAndUsuarioId(Long id, Long usuarioId);

    boolean existsByEmailAndUsuarioId(String email, Long usuarioId);

    boolean existsByEmailAndUsuarioIdAndIdNot(String email, Long usuarioId, Long id);

    long countByUsuarioId(Long usuarioId);
}
