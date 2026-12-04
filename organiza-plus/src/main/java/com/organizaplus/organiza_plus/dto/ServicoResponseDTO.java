
package com.organizaplus.organiza_plus.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class ServicoResponseDTO {

    private Long id;
    private String titulo;
    private String descricao;
    private BigDecimal valor;
    private String status;
    private LocalDate dataCriacao;
    private LocalDate dataConclusao;

    private Long clienteId;

    public ServicoResponseDTO(Long id, String titulo, String descricao,
            BigDecimal valor, String status, LocalDate dataCriacao,
            LocalDate dataConclusao, Long clienteId) {

        this.id = id;
        this.titulo = titulo;
        this.descricao = descricao;
        this.valor = valor;
        this.status = status;
        this.dataCriacao = dataCriacao;
        this.dataConclusao = dataConclusao;

        this.clienteId = clienteId;
    }

    public Long getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public BigDecimal getValor() {
        return valor;
    }

    public String getStatus() {
        return status;
    }

    public LocalDate getDataCriacao() {
        return dataCriacao;
    }

    public LocalDate getDataConclusao() {
        return dataConclusao;
    }

    public Long getClienteId() {
        return clienteId;
    }
}
