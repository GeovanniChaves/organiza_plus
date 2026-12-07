package com.organizaplus.organiza_plus.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.ServicoRequestDTO;
import com.organizaplus.organiza_plus.dto.ServicoResponseDTO;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.Servico;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.exception.RecursoNaoEncontradoException;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Service
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final ClienteRepository clienteRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public ServicoService(
            ServicoRepository servicoRepository,
            ClienteRepository clienteRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.servicoRepository = servicoRepository;
        this.clienteRepository = clienteRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public ServicoResponseDTO salvar(ServicoRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();

        Cliente cliente = clienteRepository.findByIdAndUsuarioId(dados.getClienteId(), usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));

        Servico servico = new Servico();
        servico.setTitulo(dados.getTitulo());
        servico.setDescricao(dados.getDescricao());
        servico.setValor(dados.getValor());
        servico.setStatus(dados.getStatus());
        servico.setDataCriacao(dados.getDataCriacao());
        servico.setDataConclusao(dados.getDataConclusao());
        servico.setCliente(cliente);
        servico.setUsuario(usuario);

        Servico servicoSalvo = servicoRepository.save(servico);
        return converterParaResponseDTO(servicoSalvo);
    }

    public List<ServicoResponseDTO> listarTodos() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        return servicoRepository.findAllByUsuarioId(usuario.getId())
                .stream()
                .map(this::converterParaResponseDTO)
                .collect(Collectors.toList());
    }

    public ServicoResponseDTO buscarPorId(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Servico servico = servicoRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));
        return converterParaResponseDTO(servico);
    }

    public ServicoResponseDTO atualizar(Long id, ServicoRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();

        Servico servico = servicoRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));

        Cliente cliente = clienteRepository.findByIdAndUsuarioId(dados.getClienteId(), usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));

        servico.setTitulo(dados.getTitulo());
        servico.setDescricao(dados.getDescricao());
        servico.setValor(dados.getValor());
        servico.setStatus(dados.getStatus());
        servico.setDataCriacao(dados.getDataCriacao());
        servico.setDataConclusao(dados.getDataConclusao());
        servico.setCliente(cliente);

        Servico servicoAtualizado = servicoRepository.save(servico);
        return converterParaResponseDTO(servicoAtualizado);
    }

    public void excluir(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        if (!servicoRepository.existsByIdAndUsuarioId(id, usuario.getId())) {
            throw new RecursoNaoEncontradoException("Serviço não encontrado");
        }
        servicoRepository.deleteById(id);
    }

    private ServicoResponseDTO converterParaResponseDTO(Servico servico) {
        return new ServicoResponseDTO(
                servico.getId(),
                servico.getTitulo(),
                servico.getDescricao(),
                servico.getValor(),
                servico.getStatus(),
                servico.getDataCriacao(),
                servico.getDataConclusao(),
                servico.getCliente().getId());
    }
}
