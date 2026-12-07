package com.organizaplus.organiza_plus.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.organizaplus.organiza_plus.entity.MeioPagamento;
import com.organizaplus.organiza_plus.entity.TipoMovimento;

public class MovimentoCaixaRequestDTO {
    private TipoMovimento tipo;
    private String descricao;
    private BigDecimal valor;
    private LocalDate dataMovimentacao;
    private MeioPagamento meioPagamento;
    private String descricaoMeioPagamento;
    private boolean pago;
    private LocalDate dataPagamento;
    private Long clienteId;
    private Long servicoId;

    public TipoMovimento getTipo() { return tipo; }
    public void setTipo(TipoMovimento tipo) { this.tipo = tipo; }
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public BigDecimal getValor() { return valor; }
    public void setValor(BigDecimal valor) { this.valor = valor; }
    public LocalDate getDataMovimentacao() { return dataMovimentacao; }
    public void setDataMovimentacao(LocalDate dataMovimentacao) { this.dataMovimentacao = dataMovimentacao; }
    public MeioPagamento getMeioPagamento() { return meioPagamento; }
    public void setMeioPagamento(MeioPagamento meioPagamento) { this.meioPagamento = meioPagamento; }
    public String getDescricaoMeioPagamento() { return descricaoMeioPagamento; }
    public void setDescricaoMeioPagamento(String descricaoMeioPagamento) { this.descricaoMeioPagamento = descricaoMeioPagamento; }
    public boolean isPago() { return pago; }
    public void setPago(boolean pago) { this.pago = pago; }
    public LocalDate getDataPagamento() { return dataPagamento; }
    public void setDataPagamento(LocalDate dataPagamento) { this.dataPagamento = dataPagamento; }
    public Long getClienteId() { return clienteId; }
    public void setClienteId(Long clienteId) { this.clienteId = clienteId; }
    public Long getServicoId() { return servicoId; }
    public void setServicoId(Long servicoId) { this.servicoId = servicoId; }
}
