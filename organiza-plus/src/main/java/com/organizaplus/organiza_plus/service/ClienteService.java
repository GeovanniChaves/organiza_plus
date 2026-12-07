package com.organizaplus.organiza_plus.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.ClienteRequestDTO;
import com.organizaplus.organiza_plus.dto.ClienteResponseDTO;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.exception.ConflitoException;
import com.organizaplus.organiza_plus.exception.RecursoNaoEncontradoException;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public ClienteService(
            ClienteRepository clienteRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.clienteRepository = clienteRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public ClienteResponseDTO salvar(ClienteRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        String email = normalizarEmail(dados.getEmail());

        if (clienteRepository.existsByEmailAndUsuarioId(email, usuario.getId())) {
            throw new ConflitoException("Você já possui um cliente cadastrado com este e-mail.");
        }

        Cliente cliente = new Cliente();
        cliente.setNome(dados.getNome());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(email);
        cliente.setObservacoes(dados.getObservacoes());
        cliente.setUsuario(usuario);

        Cliente clienteSalvo = clienteRepository.save(cliente);
        return converterParaResponseDTO(clienteSalvo);
    }

    public List<ClienteResponseDTO> listarTodos() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        return clienteRepository.findAllByUsuarioId(usuario.getId())
                .stream()
                .map(this::converterParaResponseDTO)
                .collect(Collectors.toList());
    }

    public ClienteResponseDTO buscarPorId(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Cliente cliente = clienteRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));
        return converterParaResponseDTO(cliente);
    }

    public ClienteResponseDTO atualizar(Long id, ClienteRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Cliente cliente = clienteRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));

        String email = normalizarEmail(dados.getEmail());
        if (clienteRepository.existsByEmailAndUsuarioIdAndIdNot(email, usuario.getId(), id)) {
            throw new ConflitoException("Você já possui outro cliente cadastrado com este e-mail.");
        }

        cliente.setNome(dados.getNome());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(email);
        cliente.setObservacoes(dados.getObservacoes());

        Cliente clienteAtualizado = clienteRepository.save(cliente);
        return converterParaResponseDTO(clienteAtualizado);
    }

    public void excluir(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        if (!clienteRepository.existsByIdAndUsuarioId(id, usuario.getId())) {
            throw new RecursoNaoEncontradoException("Cliente não encontrado");
        }
        clienteRepository.deleteById(id);
    }

    private ClienteResponseDTO converterParaResponseDTO(Cliente cliente) {
        return new ClienteResponseDTO(
                cliente.getId(),
                cliente.getNome(),
                cliente.getTelefone(),
                cliente.getEmail(),
                cliente.getObservacoes());
    }

    private static String normalizarEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }
}
