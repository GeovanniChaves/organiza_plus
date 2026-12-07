
package com.organizaplus.organiza_plus.controller;

import java.math.BigDecimal;

import org.springframework.web.bind.annotation.*;

import com.organizaplus.organiza_plus.service.CalculoJurosService;

@RestController
@RequestMapping("/juros")
public class CalculoJurosController {

    private final CalculoJurosService calculoJurosService;

    public CalculoJurosController(CalculoJurosService calculoJurosService) {
        this.calculoJurosService = calculoJurosService;
    }

    @GetMapping("/calcular")
    public BigDecimal calcular(
            @RequestParam BigDecimal valor,
            @RequestParam BigDecimal taxaPercentual,
            @RequestParam String tipo) {

        return calculoJurosService.calcular(valor, taxaPercentual, tipo);
    }
}
