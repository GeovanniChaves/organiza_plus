package com.organizaplus.organiza_plus.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.MovimentoCaixaRequestDTO;
import com.organizaplus.organiza_plus.dto.MovimentoCaixaResponseDTO;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.MovimentoCaixa;
import com.organizaplus.organiza_plus.entity.MeioPagamento;
import com.organizaplus.organiza_plus.entity.Servico;
import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.exception.RecursoNaoEncontradoException;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.MovimentoCaixaRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Service
public class MovimentoCaixaService {

    private final MovimentoCaixaRepository movimentoCaixaRepository;
    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public MovimentoCaixaService(
            MovimentoCaixaRepository movimentoCaixaRepository,
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.movimentoCaixaRepository = movimentoCaixaRepository;
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public MovimentoCaixaResponseDTO salvar(MovimentoCaixaRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        MovimentoCaixa movimento = new MovimentoCaixa();
        preencher(movimento, dados, usuario);
        return converter(movimentoCaixaRepository.save(movimento));
    }

    public List<MovimentoCaixaResponseDTO> listarTodos() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        return movimentoCaixaRepository.findAllByUsuarioIdOrderByDataMovimentacaoDescIdDesc(usuario.getId())
                .stream()
                .map(this::converter)
                .toList();
    }

    public MovimentoCaixaResponseDTO atualizar(Long id, MovimentoCaixaRequestDTO dados) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        MovimentoCaixa movimento = movimentoCaixaRepository.findByIdAndUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Movimentação não encontrada"));
        preencher(movimento, dados, usuario);
        return converter(movimentoCaixaRepository.save(movimento));
    }

    public void excluir(Long id) {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        if (!movimentoCaixaRepository.existsByIdAndUsuarioId(id, usuario.getId())) {
            throw new RecursoNaoEncontradoException("Movimentação não encontrada");
        }
        movimentoCaixaRepository.deleteById(id);
    }

    private void preencher(MovimentoCaixa movimento, MovimentoCaixaRequestDTO dados, Usuario usuario) {
        validar(dados);

        movimento.setTipo(dados.getTipo());
        movimento.setDescricao(dados.getDescricao().trim());
        movimento.setValor(dados.getValor());
        movimento.setDataMovimentacao(dados.getDataMovimentacao());
        movimento.setMeioPagamento(dados.getMeioPagamento());
        movimento.setDescricaoMeioPagamento(
                dados.getMeioPagamento() == MeioPagamento.OUTRO && dados.getDescricaoMeioPagamento() != null
                        ? dados.getDescricaoMeioPagamento().trim()
                        : null);
        movimento.setPago(dados.isPago());
        movimento.setDataPagamento(dados.isPago()
                ? dados.getDataPagamento() != null ? dados.getDataPagamento() : dados.getDataMovimentacao()
                : null);
        movimento.setCliente(null);
        movimento.setServico(null);

        if (dados.getClienteId() != null) {
            Cliente cliente = clienteRepository.findByIdAndUsuarioId(dados.getClienteId(), usuario.getId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));
            movimento.setCliente(cliente);
        }

        if (dados.getServicoId() != null) {
            Servico servico = servicoRepository.findByIdAndUsuarioId(dados.getServicoId(), usuario.getId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Serviço não encontrado"));
            movimento.setServico(servico);
        }

        movimento.setUsuario(usuario);
    }

    private void validar(MovimentoCaixaRequestDTO dados) {
        if (dados.getTipo() == null) throw new IllegalArgumentException("Informe o tipo da movimentação.");
        if (dados.getDescricao() == null || dados.getDescricao().trim().isEmpty()) {
            throw new IllegalArgumentException("Informe a descrição da movimentação.");
        }
        if (dados.getValor() == null || dados.getValor().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Informe um valor maior que zero.");
        }
        if (dados.getDataMovimentacao() == null) {
            throw new IllegalArgumentException("Informe a data da movimentação.");
        }
        if (dados.getMeioPagamento() == null) {
            throw new IllegalArgumentException("Informe o meio de pagamento.");
        }
        if (dados.getMeioPagamento() == MeioPagamento.OUTRO
                && (dados.getDescricaoMeioPagamento() == null || dados.getDescricaoMeioPagamento().trim().isEmpty())) {
            throw new IllegalArgumentException("Informe o nome do meio de pagamento.");
        }
        if (dados.isPago() && dados.getDataPagamento() != null
                && dados.getDataPagamento().isBefore(dados.getDataMovimentacao())) {
            throw new IllegalArgumentException("A data do pagamento não pode ser anterior à movimentação.");
        }
    }

    private MovimentoCaixaResponseDTO converter(MovimentoCaixa movimento) {
        return new MovimentoCaixaResponseDTO(
                movimento.getId(),
                movimento.getTipo(),
                movimento.getDescricao(),
                movimento.getValor(),
                movimento.getDataMovimentacao(),
                movimento.getMeioPagamento(),
                movimento.getDescricaoMeioPagamento(),
                movimento.isPago(),
                movimento.getDataPagamento(),
                movimento.getCliente() != null ? movimento.getCliente().getId() : null,
                movimento.getServico() != null ? movimento.getServico().getId() : null);
    }
}
