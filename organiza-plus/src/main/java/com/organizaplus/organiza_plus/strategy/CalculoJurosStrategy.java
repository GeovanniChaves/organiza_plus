package com.organizaplus.organiza_plus.strategy;

import java.math.BigDecimal;


public interface CalculoJurosStrategy {
    BigDecimal calcular(BigDecimal valor, BigDecimal taxaPercentual);
}

