
package com.organizaplus.organiza_plus.service;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.util.List;
import java.util.stream.Collectors;

import com.organizaplus.organiza_plus.dto.AnotacaoRequestDTO;
import com.organizaplus.organiza_plus.dto.AnotacaoResponseDTO;
import com.organizaplus.organiza_plus.entity.Anotacao;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.Servico;

import com.organizaplus.organiza_plus.repository.AnotacaoRepository;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;

@Service
public class AnotacaoService {

    private final AnotacaoRepository anotacaoRepository;
    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;

    public AnotacaoService(
            AnotacaoRepository anotacaoRepository,
            ClienteRepository clienteRepository,
            ServicoRepository servicoRepository) {

        this.anotacaoRepository = anotacaoRepository;
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        
        
    }
    

public AnotacaoResponseDTO salvar(AnotacaoRequestDTO dados) {

    Cliente cliente = clienteRepository.findById(dados.getClienteId())
            .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

    Anotacao anotacao = new Anotacao();

    anotacao.setTexto(dados.getTexto());
    anotacao.setDataCriacao(LocalDateTime.now());
    anotacao.setCliente(cliente);

    if (dados.getServicoId() != null) {

        Servico servico = servicoRepository.findById(dados.getServicoId())
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));

        anotacao.setServico(servico);
    }

    Anotacao anotacaoSalva = anotacaoRepository.save(anotacao);

    return converterParaResponseDTO(anotacaoSalva);
}



	private AnotacaoResponseDTO converterParaResponseDTO(Anotacao anotacao) {
	
	    return new AnotacaoResponseDTO(
	        anotacao.getId(),
	        anotacao.getTexto(),
	        anotacao.getDataCriacao(),
	        anotacao.getCliente().getId(),
	        anotacao.getServico() != null ? anotacao.getServico().getId() : null
	    );
	}


	public List<AnotacaoResponseDTO> listarTodos() {
	
	    return anotacaoRepository.findAll()
	            .stream()
	            .map(anotacao -> converterParaResponseDTO(anotacao))
	            .collect(Collectors.toList());
	}


	public AnotacaoResponseDTO buscarPorId(Long id) {
	
	    Anotacao anotacao = anotacaoRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Anotação não encontrada"));
	
	    return converterParaResponseDTO(anotacao);
	}


public AnotacaoResponseDTO atualizar(Long id, AnotacaoRequestDTO dados) {

    Anotacao anotacao = anotacaoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Anotação não encontrada"));

    Cliente cliente = clienteRepository.findById(dados.getClienteId())
            .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

    anotacao.setTexto(dados.getTexto());
    anotacao.setCliente(cliente);

    anotacao.setServico(null);

    if (dados.getServicoId() != null) {

        Servico servico = servicoRepository.findById(dados.getServicoId())
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));

        anotacao.setServico(servico);
    }

    Anotacao anotacaoAtualizada = anotacaoRepository.save(anotacao);

    return converterParaResponseDTO(anotacaoAtualizada);
    
	}

	public void excluir(Long id) {
	
	    if (!anotacaoRepository.existsById(id)) {
	        throw new RuntimeException("Anotação não encontrada");
	    }
	
	    anotacaoRepository.deleteById(id);
	}


}
