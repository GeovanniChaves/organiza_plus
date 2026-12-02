
package com.organizaplus.organiza_plus.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.dto.ClienteRequestDTO;
import com.organizaplus.organiza_plus.dto.ClienteResponseDTO;
import com.organizaplus.organiza_plus.entity.Cliente;
import com.organizaplus.organiza_plus.repository.ClienteRepository;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    public ClienteResponseDTO salvar(ClienteRequestDTO dados) {

        Cliente cliente = new Cliente();

        cliente.setNome(dados.getNome());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(dados.getEmail());
        cliente.setObservacoes(dados.getObservacoes());

        Cliente clienteSalvo = clienteRepository.save(cliente);

        return new ClienteResponseDTO(
                clienteSalvo.getId(),
                clienteSalvo.getNome(),
                clienteSalvo.getTelefone(),
                clienteSalvo.getEmail(),
                clienteSalvo.getObservacoes()
        );
    }

    public List<ClienteResponseDTO> listarTodos() {

        return clienteRepository.findAll()
                .stream()
                .map(cliente -> new ClienteResponseDTO(
                        cliente.getId(),
                        cliente.getNome(),
                        cliente.getTelefone(),
                        cliente.getEmail(),
                        cliente.getObservacoes()
                ))
                .collect(Collectors.toList());
    }

    public ClienteResponseDTO buscarPorId(Long id) {

        Cliente cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

        return new ClienteResponseDTO(
                cliente.getId(),
                cliente.getNome(),
                cliente.getTelefone(),
                cliente.getEmail(),
                cliente.getObservacoes()
        );
    }

    public ClienteResponseDTO atualizar(Long id, ClienteRequestDTO dados) {

        Cliente cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

        cliente.setNome(dados.getNome());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(dados.getEmail());
        cliente.setObservacoes(dados.getObservacoes());

        Cliente clienteAtualizado = clienteRepository.save(cliente);

        return new ClienteResponseDTO(
                clienteAtualizado.getId(),
                clienteAtualizado.getNome(),
                clienteAtualizado.getTelefone(),
                clienteAtualizado.getEmail(),
                clienteAtualizado.getObservacoes()
        );
    }

    public void excluir(Long id) {

        if (!clienteRepository.existsById(id)) {
            throw new RuntimeException("Cliente não encontrado");
        }

        clienteRepository.deleteById(id);
    }
}
