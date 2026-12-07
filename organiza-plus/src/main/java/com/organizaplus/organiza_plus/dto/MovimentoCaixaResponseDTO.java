package com.organizaplus.organiza_plus.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.organizaplus.organiza_plus.entity.MeioPagamento;
import com.organizaplus.organiza_plus.entity.TipoMovimento;

public record MovimentoCaixaResponseDTO(
        Long id,
        TipoMovimento tipo,
        String descricao,
        BigDecimal valor,
        LocalDate dataMovimentacao,
        MeioPagamento meioPagamento,
        String descricaoMeioPagamento,
        boolean pago,
        LocalDate dataPagamento,
        Long clienteId,
        Long servicoId) {
}
