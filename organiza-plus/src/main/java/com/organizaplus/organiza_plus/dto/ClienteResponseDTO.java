
package com.organizaplus.organiza_plus.dto;

public class ClienteResponseDTO {

    private Long id;
    private String nome;
    private String telefone;
    private String email;
    private String observacoes;

    public ClienteResponseDTO(Long id, String nome, String telefone, String email, String observacoes) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
        this.observacoes = observacoes;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getTelefone() {
        return telefone;
    }

    public String getEmail() {
        return email;
    }

    public String getObservacoes() {
        return observacoes;
    }
}
