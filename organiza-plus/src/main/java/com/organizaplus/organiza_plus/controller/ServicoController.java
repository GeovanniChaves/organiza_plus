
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

import com.organizaplus.organiza_plus.dto.ServicoRequestDTO;
import com.organizaplus.organiza_plus.dto.ServicoResponseDTO;
import com.organizaplus.organiza_plus.service.ServicoService;

@RestController
@RequestMapping("/servicos")
public class ServicoController {

    private final ServicoService servicoService;

    public ServicoController(ServicoService servicoService) {
        this.servicoService = servicoService;
    }

    @PostMapping
    public ServicoResponseDTO salvar(@RequestBody ServicoRequestDTO dados) {
        return servicoService.salvar(dados);
    }

    @GetMapping
    public List<ServicoResponseDTO> listarTodos() {
        return servicoService.listarTodos();
    }

    @GetMapping("/{id}")
    public ServicoResponseDTO buscarPorId(@PathVariable Long id) {
        return servicoService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public ServicoResponseDTO atualizar(
            @PathVariable Long id,
            @RequestBody ServicoRequestDTO dados) {
        return servicoService.atualizar(id, dados);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        servicoService.excluir(id);
    }
}
