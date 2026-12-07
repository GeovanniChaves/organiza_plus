package com.organizaplus.organiza_plus.facade;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.stereotype.Component;

import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.entity.MovimentoCaixa;
import com.organizaplus.organiza_plus.entity.TipoMovimento;
import com.organizaplus.organiza_plus.repository.AnotacaoRepository;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.MovimentoCaixaRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Component
public class DashboardFacade {

    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final AnotacaoRepository anotacaoRepository;
    private final MovimentoCaixaRepository movimentoCaixaRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public DashboardFacade(
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository,
            AnotacaoRepository anotacaoRepository,
            MovimentoCaixaRepository movimentoCaixaRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.anotacaoRepository = anotacaoRepository;
        this.movimentoCaixaRepository = movimentoCaixaRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public Map<String, Object> obterResumo() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Long usuarioId = usuario.getId();

        long totalClientes = clienteRepository.countByUsuarioId(usuarioId);
        long totalServicos = servicoRepository.countByUsuarioId(usuarioId);
        long totalAnotacoes = anotacaoRepository.countByUsuarioId(usuarioId);

        BigDecimal entradasPagas = BigDecimal.ZERO;
        BigDecimal saidasPagas = BigDecimal.ZERO;
        BigDecimal pendenteReceber = BigDecimal.ZERO;

        for (MovimentoCaixa movimento : movimentoCaixaRepository.findAllByUsuarioIdOrderByDataMovimentacaoDescIdDesc(usuarioId)) {
            if (movimento.isPago()) {
                if (movimento.getTipo() == TipoMovimento.ENTRADA) {
                    entradasPagas = entradasPagas.add(movimento.getValor());
                } else {
                    saidasPagas = saidasPagas.add(movimento.getValor());
                }
            } else if (movimento.getTipo() == TipoMovimento.ENTRADA) {
                pendenteReceber = pendenteReceber.add(movimento.getValor());
            }
        }

        BigDecimal saldo = entradasPagas.subtract(saidasPagas);

        Map<String, Object> resumo = new LinkedHashMap<>();
        resumo.put("totalClientes", totalClientes);
        resumo.put("totalServicos", totalServicos);
        resumo.put("totalAnotacoes", totalAnotacoes);
        resumo.put("saldoCaixa", saldo);
        resumo.put("entradasPagas", entradasPagas);
        resumo.put("saidasPagas", saidasPagas);
        resumo.put("pendenteReceber", pendenteReceber);
        return resumo;
    }
}
