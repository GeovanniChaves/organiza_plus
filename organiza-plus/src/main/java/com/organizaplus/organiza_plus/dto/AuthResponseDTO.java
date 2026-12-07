package com.organizaplus.organiza_plus.dto;

public class AuthResponseDTO {

    private String token;
    private String tipo;
    private UsuarioResponseDTO usuario;

    public AuthResponseDTO(String token, String tipo, UsuarioResponseDTO usuario) {
        this.token = token;
        this.tipo = tipo;
        this.usuario = usuario;
    }

    public String getToken() {
        return token;
    }

    public String getTipo() {
        return tipo;
    }

    public UsuarioResponseDTO getUsuario() {
        return usuario;
    }
}
