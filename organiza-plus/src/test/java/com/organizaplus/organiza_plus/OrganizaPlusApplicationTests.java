package com.organizaplus.organiza_plus;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import com.organizaplus.organiza_plus.repository.AnotacaoRepository;
import com.organizaplus.organiza_plus.repository.ClienteRepository;
import com.organizaplus.organiza_plus.repository.ServicoRepository;
import com.organizaplus.organiza_plus.repository.UsuarioRepository;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@SpringBootTest
class OrganizaPlusApplicationTests {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private AnotacaoRepository anotacaoRepository;

    @Autowired
    private ServicoRepository servicoRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    private MockMvc mockMvc;

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();
        limparBanco();
    }

    @AfterEach
    void cleanup() {
        limparBanco();
    }

    private void limparBanco() {
        anotacaoRepository.deleteAll();
        servicoRepository.deleteAll();
        clienteRepository.deleteAll();
        usuarioRepository.deleteAll();
    }

    @Test
    void deveExigirAutenticacaoNosEndpointsProtegidos() throws Exception {
        mockMvc.perform(get("/dashboard/resumo"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/clientes"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/juros/calcular")
                        .param("valor", "1000")
                        .param("taxaPercentual", "3")
                        .param("tipo", "SIMPLES"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void deveIsolarDadosPorUsuarioAutenticado() throws Exception {
        String tokenA = cadastrarEObterToken("Maria", "maria@teste.com", "123456");
        String tokenB = cadastrarEObterToken("Joao", "joao@teste.com", "123456");

        MvcResult clienteResult = mockMvc.perform(post("/clientes")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nome":"Cliente A","telefone":"11999990000","email":"mesmo@cliente.com","observacoes":"VIP"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Cliente A"))
                .andReturn();

        Long clienteAId = objectMapper.readTree(clienteResult.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/anotacoes")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"texto\":\"Nota privada de Maria\",\"clienteId\":" + clienteAId + ",\"servicoId\":null}"))
                .andExpect(status().isOk());

        // Usuário A enxerga seus totais
        mockMvc.perform(get("/dashboard/resumo")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalClientes").value(1))
                .andExpect(jsonPath("$.totalAnotacoes").value(1));

        // Usuário B não enxerga os dados de A
        mockMvc.perform(get("/dashboard/resumo")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalClientes").value(0))
                .andExpect(jsonPath("$.totalAnotacoes").value(0));

        mockMvc.perform(get("/clientes/" + clienteAId)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isNotFound());

        mockMvc.perform(delete("/clientes/" + clienteAId)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isNotFound());

        // Usuário B pode cadastrar cliente com o mesmo e-mail sem conflitar com A
        mockMvc.perform(post("/clientes")
                        .header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nome":"Cliente B","telefone":"11888880000","email":"mesmo@cliente.com","observacoes":""}
                                """))
                .andExpect(status().isOk());

        // Login funciona com senha cadastrada e calcula juros autenticado
        MvcResult loginResult = mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"maria@teste.com","senha":"123456"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.usuario.email").value("maria@teste.com"))
                .andReturn();

        String tokenLoginA = objectMapper.readTree(loginResult.getResponse().getContentAsString()).get("token").asText();

        mockMvc.perform(get("/juros/calcular")
                        .header("Authorization", "Bearer " + tokenLoginA)
                        .param("valor", "1000")
                        .param("taxaPercentual", "3")
                        .param("tipo", "SIMPLES"))
                .andExpect(status().isOk());
    }

    private String cadastrarEObterToken(String nome, String email, String senha) throws Exception {
        String body = objectMapper.writeValueAsString(new java.util.LinkedHashMap<String, String>() {{
            put("nome", nome);
            put("email", email);
            put("senha", senha);
        }});

        MvcResult result = mockMvc.perform(post("/auth/cadastro")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode json = objectMapper.readTree(result.getResponse().getContentAsString());
        return json.get("token").asText();
    }
}
