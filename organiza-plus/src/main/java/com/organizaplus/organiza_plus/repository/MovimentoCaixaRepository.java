package com.organizaplus.organiza_plus.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.organizaplus.organiza_plus.entity.MovimentoCaixa;

public interface MovimentoCaixaRepository extends JpaRepository<MovimentoCaixa, Long> {
    List<MovimentoCaixa> findAllByUsuarioIdOrderByDataMovimentacaoDescIdDesc(Long usuarioId);
    Optional<MovimentoCaixa> findByIdAndUsuarioId(Long id, Long usuarioId);
    boolean existsByIdAndUsuarioId(Long id, Long usuarioId);
}
