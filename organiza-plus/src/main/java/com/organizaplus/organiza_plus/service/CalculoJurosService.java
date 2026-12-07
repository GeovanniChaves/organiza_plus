
package com.organizaplus.organiza_plus.service;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.organizaplus.organiza_plus.strategy.JurosSimplesStrategy;
import com.organizaplus.organiza_plus.strategy.JurosTaxaEspecialStrategy;

@Service
public class CalculoJurosService {

    private final JurosSimplesStrategy jurosSimples;
    private final JurosTaxaEspecialStrategy jurosEspecial;

    public CalculoJurosService(
            JurosSimplesStrategy jurosSimples,
            JurosTaxaEspecialStrategy jurosEspecial) {

        this.jurosSimples = jurosSimples;
        this.jurosEspecial = jurosEspecial;
    }


	public BigDecimal calcular(BigDecimal valor, BigDecimal taxaPercentual, String tipo) {
	    if (tipo.equalsIgnoreCase("SIMPLES")) {
	        return jurosSimples.calcular(valor, taxaPercentual);
	    }
	
	    if (tipo.equalsIgnoreCase("ESPECIAL")) {
	        return jurosEspecial.calcular(valor, taxaPercentual);
	    }
	
	    throw new IllegalArgumentException("Estratégia inválida");
	}

}
