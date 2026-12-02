package com.organizaplus.organiza_plus.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.organizaplus.organiza_plus.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {

}