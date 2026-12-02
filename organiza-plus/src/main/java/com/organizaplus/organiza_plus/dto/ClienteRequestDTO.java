
package com.organizaplus.organiza_plus.dto;

public class ClienteRequestDTO {

    private String nome;
    private String telefone;
    private String email;
    private String observacoes;

    public ClienteRequestDTO(String nome, String telefone, String email, String observacoes) {
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
        this.observacoes = observacoes;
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
