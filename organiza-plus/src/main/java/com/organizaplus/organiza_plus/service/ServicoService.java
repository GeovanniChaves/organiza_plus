
package com.organizaplus.organiza_plus.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.ServicoRequestDTO;
import com.organizaplus.organiza_plus.dto.ServicoResponseDTO;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.entity.Servico;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;

@Service
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final ClienteRepository clienteRepository;

    public ServicoService(ServicoRepository servicoRepository,
            ClienteRepository clienteRepository) {

        this.servicoRepository = servicoRepository;
        this.clienteRepository = clienteRepository;
    }

    public ServicoResponseDTO salvar(ServicoRequestDTO dados) {

        Cliente cliente = clienteRepository.findById(dados.getClienteId())
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

        Servico servico = new Servico();

        servico.setTitulo(dados.getTitulo());
        servico.setDescricao(dados.getDescricao());
        servico.setValor(dados.getValor());
        servico.setStatus(dados.getStatus());
        servico.setDataCriacao(dados.getDataCriacao());
        servico.setDataConclusao(dados.getDataConclusao());
        servico.setCliente(cliente);

        Servico servicoSalvo = servicoRepository.save(servico);

        return converterParaResponseDTO(servicoSalvo);
    }

    public List<ServicoResponseDTO> listarTodos() {

        return servicoRepository.findAll()
                .stream()
                .map(servico -> converterParaResponseDTO(servico))
                .collect(Collectors.toList());
    }

    public ServicoResponseDTO buscarPorId(Long id) {

        Servico servico = servicoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));

        return converterParaResponseDTO(servico);
    }

    public ServicoResponseDTO atualizar(Long id, ServicoRequestDTO dados) {

        Servico servico = servicoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Serviço não encontrado"));

        Cliente cliente = clienteRepository.findById(dados.getClienteId())
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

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

        if (!servicoRepository.existsById(id)) {
            throw new RuntimeException("Serviço não encontrado");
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
                servico.getCliente().getId()
        );
    }
}
