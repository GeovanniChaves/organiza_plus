package com.organizaplus.organiza_plus.facade;

import java.util.Map;

import org.springframework.stereotype.Component;

import com.organizaplus.organiza_plus.entity.Usuario;
import com.organizaplus.organiza_plus.repository.AnotacaoRepository;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.security.UsuarioAutenticadoService;

@Component
public class DashboardFacade {

    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final AnotacaoRepository anotacaoRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    public DashboardFacade(
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository,
            AnotacaoRepository anotacaoRepository,
            UsuarioAutenticadoService usuarioAutenticadoService) {
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.anotacaoRepository = anotacaoRepository;
        this.usuarioAutenticadoService = usuarioAutenticadoService;
    }

    public Map<String, Long> obterResumo() {
        Usuario usuario = usuarioAutenticadoService.obterUsuarioAtual();
        Long usuarioId = usuario.getId();

        long totalClientes = clienteRepository.countByUsuarioId(usuarioId);
        long totalServicos = servicoRepository.countByUsuarioId(usuarioId);
        long totalAnotacoes = anotacaoRepository.countByUsuarioId(usuarioId);

        return Map.of(
                "totalClientes", totalClientes,
                "totalServicos", totalServicos,
                "totalAnotacoes", totalAnotacoes);
    }
}
