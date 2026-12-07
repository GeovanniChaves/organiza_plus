package com.organizaplus.organiza_plus.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.organizaplus.organiza_plus.dto.AuthResponseDTO;
import com.organizaplus.organiza_plus.dto.LoginRequestDTO;
import com.organizaplus.organiza_plus.dto.UsuarioRequestDTO;
import com.organizaplus.organiza_plus.dto.UsuarioResponseDTO;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;
import com.organizaplus.organiza_plus.service.UsuarioService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UsuarioService usuarioService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public AuthController(
            UsuarioService usuarioService,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.usuarioService = usuarioService;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    @PostMapping("/cadastro")
    public AuthResponseDTO cadastrar(@Valid @RequestBody UsuarioRequestDTO dados) {
        return usuarioService.cadastrarEAutenticar(dados);
    }

    @PostMapping("/login")
    public AuthResponseDTO login(@Valid @RequestBody LoginRequestDTO dados) {
        return usuarioService.autenticar(dados);
    }

    @GetMapping("/me")
    public UsuarioResponseDTO me() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        return new UsuarioResponseDTO(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail());
    }
}
