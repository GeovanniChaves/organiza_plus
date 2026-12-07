
package com.organizaplus.organiza_plus.strategy;

import java.math.BigDecimal;
import org.springframework.stereotype.Component;

@Component
public class JurosTaxaEspecialStrategy implements CalculoJurosStrategy {

    @Override
    public BigDecimal calcular(BigDecimal valor) {

        BigDecimal taxa = new BigDecimal("0.05");

        return valor.multiply(taxa);
    }
}
