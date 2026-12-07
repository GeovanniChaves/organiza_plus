
package com.organizaplus.organiza_plus.strategy;

import java.math.BigDecimal;
import org.springframework.stereotype.Component;

@Component
public class JurosTaxaEspecialStrategy implements CalculoJurosStrategy {

    @Override
    public BigDecimal calcular(BigDecimal valor, BigDecimal taxaPercentual) {

        BigDecimal taxa = taxaPercentual.divide(new BigDecimal("100"));

        return valor.multiply(taxa);
    }
}
