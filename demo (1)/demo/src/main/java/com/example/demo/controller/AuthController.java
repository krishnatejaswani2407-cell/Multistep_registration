package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public User signup(@RequestBody User user) {

        return userRepository.save(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {

        System.out.println("EMAIL = " + user.getEmail());
        System.out.println("PASSWORD = " + user.getPassword());

        User existing =
                userRepository.findByEmail(
                        user.getEmail()
                );

        System.out.println("DB USER = " + existing);

        if (existing != null &&
                existing.getPassword()
                        .equals(user.getPassword())) {

            return JwtUtil.generateToken(
                    existing.getId(),
                    existing.getEmail(),
                    existing.getRole()
            );
        }

        return "Invalid Credentials";
    }
}