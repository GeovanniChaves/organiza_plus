package com.organizaplus.organiza_plus.strategy;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class JurosSimplesStrategy implements CalculoJurosStrategy {


	@Override
	public BigDecimal calcular(BigDecimal valor, BigDecimal taxaPercentual) {
	    BigDecimal taxa = taxaPercentual.divide(new BigDecimal("100"));
	    return valor.multiply(taxa);
	}

}
