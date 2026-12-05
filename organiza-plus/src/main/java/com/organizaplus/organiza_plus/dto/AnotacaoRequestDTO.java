
package com.organizaplus.organiza_plus.dto;

public class AnotacaoRequestDTO {

    private String texto;
    private Long clienteId;
    private Long servicoId;

    public AnotacaoRequestDTO(String texto, Long clienteId, Long servicoId) {
        this.texto = texto;
        this.clienteId = clienteId;
        this.servicoId = servicoId;
    }

    public String getTexto() {
        return texto;
    }

    public Long getClienteId() {
        return clienteId;
    }

    public Long getServicoId() {
        return servicoId;
    }
}
