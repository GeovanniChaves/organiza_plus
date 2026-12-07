package com.organizaplus.organiza_plus.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.organizaplus.organiza_plus.dto.MovimentoCaixaRequestDTO;
import com.organizaplus.organiza_plus.dto.MovimentoCaixaResponseDTO;
import com.organizaplus.organiza_plus.service.MovimentoCaixaService;

@RestController
@RequestMapping("/livro-caixa")
public class MovimentoCaixaController {

    private final MovimentoCaixaService movimentoCaixaService;

    public MovimentoCaixaController(MovimentoCaixaService movimentoCaixaService) {
        this.movimentoCaixaService = movimentoCaixaService;
    }

    @PostMapping
    public MovimentoCaixaResponseDTO salvar(@RequestBody MovimentoCaixaRequestDTO dados) {
        return movimentoCaixaService.salvar(dados);
    }

    @GetMapping
    public List<MovimentoCaixaResponseDTO> listarTodos() {
        return movimentoCaixaService.listarTodos();
    }

    @PutMapping("/{id}")
    public MovimentoCaixaResponseDTO atualizar(
            @PathVariable Long id,
            @RequestBody MovimentoCaixaRequestDTO dados) {
        return movimentoCaixaService.atualizar(id, dados);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        movimentoCaixaService.excluir(id);
    }
}
