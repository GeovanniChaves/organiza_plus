package com.organizaplus.organiza_plus.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.AnotacaoRequestDTO;
import com.organizaplus.organiza_plus.dto.AnotacaoResponseDTO;
import com.organizaplus.organiza_plus.entity.Anotacao;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.Servico;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.exception.RecursoNaoEncontradoException;
import com.organizaplus.organiza_plus.repository.AnotacaoRepository;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Service
public class AnotacaoService {

    private final AnotacaoRepository anotacaoRepository;
    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public AnotacaoService(
            AnotacaoRepository anotacaoRepository,
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.anotacaoRepository = anotacaoRepository;
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public AnotacaoResponseDTO salvar(AnotacaoRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();

        Cliente cliente = clienteRepository.findByIdAndUsuarioId(dados.getClienteId(), usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));

        Anotacao anotacao = new Anotacao();
        anotacao.setTexto(dados.getTexto());
        anotacao.setDataCriacao(LocalDateTime.now());
        anotacao.setCliente(cliente);
        anotacao.setUsuario(usuario);

        if (dados.getServicoId() != null) {
            Servico servico = servicoRepository.findByIdAndUsuarioId(dados.getServicoId(), usuario.getId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));
            anotacao.setServico(servico);
        }

        Anotacao anotacaoSalva = anotacaoRepository.save(anotacao);
        return converterParaResponseDTO(anotacaoSalva);
    }

    public List<AnotacaoResponseDTO> listarTodos() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        return anotacaoRepository.findAllByUsuarioId(usuario.getId())
                .stream()
                .map(this::converterParaResponseDTO)
                .collect(Collectors.toList());
    }

    public AnotacaoResponseDTO buscarPorId(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Anotacao anotacao = anotacaoRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Anotação não encontrada"));
        return converterParaResponseDTO(anotacao);
    }

    public AnotacaoResponseDTO atualizar(Long id, AnotacaoRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();

        Anotacao anotacao = anotacaoRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Anotação não encontrada"));

        Cliente cliente = clienteRepository.findByIdAndUsuarioId(dados.getClienteId(), usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));

        anotacao.setTexto(dados.getTexto());
        anotacao.setCliente(cliente);
        anotacao.setServico(null);

        if (dados.getServicoId() != null) {
            Servico servico = servicoRepository.findByIdAndUsuarioId(dados.getServicoId(), usuario.getId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));
            anotacao.setServico(servico);
        }

        Anotacao anotacaoAtualizada = anotacaoRepository.save(anotacao);
        return converterParaResponseDTO(anotacaoAtualizada);
    }

    public void excluir(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        if (!anotacaoRepository.existsByIdAndUsuarioId(id, usuario.getId())) {
            throw new RecursoNaoEncontradoException("Anotação não encontrada");
        }
        anotacaoRepository.deleteById(id);
    }

    private AnotacaoResponseDTO converterParaResponseDTO(Anotacao anotacao) {
        return new AnotacaoResponseDTO(
                anotacao.getId(),
                anotacao.getTexto(),
                anotacao.getDataCriacao(),
                anotacao.getCliente().getId(),
                anotacao.getServico() != null ? anotacao.getServico().getId() : null);
    }
}
