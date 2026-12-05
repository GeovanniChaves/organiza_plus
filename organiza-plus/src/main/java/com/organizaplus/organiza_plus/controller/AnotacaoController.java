
package com.organizaplus.organiza_plus.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.organizaplus.organiza_plus.dto.AnotacaoRequestDTO;
import com.organizaplus.organiza_plus.dto.AnotacaoResponseDTO;
import com.organizaplus.organiza_plus.service.AnotacaoService;

@RestController
@RequestMapping("/anotacoes")
public class AnotacaoController {

    private final AnotacaoService anotacaoService;

    public AnotacaoController(AnotacaoService anotacaoService) {
        this.anotacaoService = anotacaoService;
    }

    @PostMapping
    public AnotacaoResponseDTO salvar(@RequestBody AnotacaoRequestDTO dados) {
        return anotacaoService.salvar(dados);
    }

    @GetMapping
    public List<AnotacaoResponseDTO> listarTodos() {
        return anotacaoService.listarTodos();
    }

    @GetMapping("/{id}")
    public AnotacaoResponseDTO buscarPorId(@PathVariable Long id) {
        return anotacaoService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public AnotacaoResponseDTO atualizar(
            @PathVariable Long id,
            @RequestBody AnotacaoRequestDTO dados) {
        return anotacaoService.atualizar(id, dados);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        anotacaoService.excluir(id);
    }
}
