
package com.organizaplus.organiza_plus.facade;

import org.springframework.stereotype.Component;

import java.util.Map;

import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.repository.AnotacaoRepository;

@Component
public class DashboardFacade {

    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final AnotacaoRepository anotacaoRepository;

    public DashboardFacade(
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository,
            AnotacaoRepository anotacaoRepository) {

        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.anotacaoRepository = anotacaoRepository;
    }
    

public Map<String, Long> obterResumo() {

    long totalClientes = clienteRepository.count();

    long totalServicos = servicoRepository.count();

    long totalAnotacoes = anotacaoRepository.count();

    return Map.of(
        "totalClientes", totalClientes,
        "totalServicos", totalServicos,
        "totalAnotacoes", totalAnotacoes
    );
}

}
