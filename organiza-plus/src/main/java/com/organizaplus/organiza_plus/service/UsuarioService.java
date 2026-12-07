package com.organizaplus.organiza_plus.service;

import java.util.List;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.AuthResponseDTO;
import com.organizaplus.organiza_plus.dto.LoginRequestDTO;
import com.organizaplus.organiza_plus.dto.UsuarioRequestDTO;
import com.organizaplus.organiza_plus.dto.UsuarioResponseDTO;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.exception.ConflitoException;
import com.organizaplus.organiza_plus.repository.UsuarioRepository;
import com.organizaplus.organiza_plus.security.JwtService;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public UsuarioService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public UsuarioResponseDTO salvar(UsuarioRequestDTO dados) {
        Usuario usuarioSalvo = criarUsuario(dados);
        return converterParaDTO(usuarioSalvo);
    }

    public AuthResponseDTO cadastrarEAutenticar(UsuarioRequestDTO dados) {
        Usuario usuarioSalvo = criarUsuario(dados);
        String token = jwtService.gerarToken(usuarioSalvo);
        return new AuthResponseDTO(token, "Bearer", converterParaDTO(usuarioSalvo));
    }

    public AuthResponseDTO autenticar(LoginRequestDTO dados) {
        String emailNormalizado = normalizarEmail(dados.getEmail());

        Usuario usuario = usuarioRepository.findByEmail(emailNormalizado)
                .orElseThrow(() -> new BadCredentialsException("E-mail ou senha inválidos."));

        if (!passwordEncoder.matches(dados.getSenha(), usuario.getSenha())) {
            throw new BadCredentialsException("E-mail ou senha inválidos.");
        }

        String token = jwtService.gerarToken(usuario);
        return new AuthResponseDTO(token, "Bearer", converterParaDTO(usuario));
    }

    public List<UsuarioResponseDTO> listarTodos() {
        Usuario atual = usuarioAutenticadoService.obterUsuarioAtual();
        return List.of(converterParaDTO(atual));
    }

    private Usuario criarUsuario(UsuarioRequestDTO dados) {
        String emailNormalizado = normalizarEmail(dados.getEmail());

        if (usuarioRepository.existsByEmail(emailNormalizado)) {
            throw new ConflitoException("Já existe uma conta cadastrada com este e-mail.");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(dados.getNome().trim());
        usuario.setEmail(emailNormalizado);
        usuario.setSenha(passwordEncoder.encode(dados.getSenha()));

        return usuarioRepository.save(usuario);
    }

    private UsuarioResponseDTO converterParaDTO(Usuario usuario) {
        return new UsuarioResponseDTO(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail());
    }

    private static String normalizarEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }
}
