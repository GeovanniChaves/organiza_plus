package com.organizaplus.organiza_plus.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.organizaplus.organiza_plus.entity.Anotacao;

public interface AnotacaoRepository extends JpaRepository<Anotacao, Long> {

    List<Anotacao> findAllByUsuarioId(Long usuarioId);

    Optional<Anotacao> findByIdAndUsuarioId(Long id, Long usuarioId);

    boolean existsByIdAndUsuarioId(Long id, Long usuarioId);

    long countByUsuarioId(Long usuarioId);
}
