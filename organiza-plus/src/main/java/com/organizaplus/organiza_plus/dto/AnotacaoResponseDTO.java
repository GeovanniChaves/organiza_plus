
package com.organizaplus.organiza_plus.dto;

import java.time.LocalDateTime;

public class AnotacaoResponseDTO {

    private Long id;
    private String texto;
    private LocalDateTime dataCriacao;
    private Long clienteId;
    private Long servicoId;

    public AnotacaoResponseDTO(Long id, String texto, LocalDateTime dataCriacao,
            Long clienteId, Long servicoId) {

        this.id = id;
        this.texto = texto;
        this.dataCriacao = dataCriacao;
        this.clienteId = clienteId;
        this.servicoId = servicoId;
    }

    public Long getId() {
        return id;
    }

    public String getTexto() {
        return texto;
    }

    public LocalDateTime getDataCriacao() {
        return dataCriacao;
    }

    public Long getClienteId() {
        return clienteId;
    }

    public Long getServicoId() {
        return servicoId;
    }
}
