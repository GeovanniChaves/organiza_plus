
package com.organizaplus.organiza_plus.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.organizaplus.organiza_plus.facade.DashboardFacade;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardFacade dashboardFacade;

    public DashboardController(DashboardFacade dashboardFacade) {
        this.dashboardFacade = dashboardFacade;
    }

    @GetMapping("/resumo")
    public Map<String, Object> obterResumo() {
        return dashboardFacade.obterResumo();
    }
}
