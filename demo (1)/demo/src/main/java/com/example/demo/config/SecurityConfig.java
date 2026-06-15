package com.example.demo.config;
//Backend branch contribution by Team Member 1

import com.example.demo.security.JwtFilter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http)
            throws Exception {

        http

            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                    session.sessionCreationPolicy(
                            SessionCreationPolicy.STATELESS
                    )
            )

            .authorizeHttpRequests(auth -> auth

                // Public APIs
                .requestMatchers(
                        "/auth/signup",
                        "/auth/login",
                        "/swagger-ui/**",
                        "/swagger-ui.html",
                        "/v3/api-docs/**"
                ).permitAll()

                // MongoDB APIs
                .requestMatchers(
                        "/session/**",
                        "/mongo-registration/**"
                ).permitAll()

                // Event View
                .requestMatchers(
                        HttpMethod.GET,
                        "/events"
                ).permitAll()

                // Admin Only
                .requestMatchers(
                        HttpMethod.POST,
                        "/events"
                ).hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/events/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.DELETE,
                        "/events/**"
                ).hasRole("ADMIN")

                // User Only
                .requestMatchers(
                        HttpMethod.POST,
                        "/registration"
                ).hasRole("USER")
                
                .requestMatchers(
                        HttpMethod.POST,
                        "/mongo-registration"
                ).hasRole("USER")

                .anyRequest()
                .authenticated()
            )

            .addFilterBefore(
                    jwtFilter,
                    UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}