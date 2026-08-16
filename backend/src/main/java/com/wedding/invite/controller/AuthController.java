package com.wedding.invite.controller;

import com.wedding.invite.dto.ChangePasswordRequest;
import com.wedding.invite.dto.LoginRequest;
import com.wedding.invite.dto.LoginResponse;
import com.wedding.invite.entity.AdminUser;
import com.wedding.invite.repository.AdminUserRepository;
import com.wedding.invite.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(AuthenticationManager authenticationManager,
                           JwtService jwtService,
                           AdminUserRepository adminUserRepository,
                           PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        try {
            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
            String token = jwtService.generateToken(auth.getName());
            return ResponseEntity.ok(new LoginResponse(token, auth.getName()));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(java.util.Map.of("message", "اسم المستخدم أو كلمة المرور غير صحيحة"));
        }
    }

    @PostMapping("/admin/change-password")
    public ResponseEntity<?> changePassword(@Valid @RequestBody ChangePasswordRequest request, Authentication authentication) {
        AdminUser admin = adminUserRepository.findByUsername(authentication.getName())
                .orElseThrow();
        if (!passwordEncoder.matches(request.getCurrentPassword(), admin.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(java.util.Map.of("message", "كلمة المرور الحالية غير صحيحة"));
        }
        admin.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        adminUserRepository.save(admin);
        return ResponseEntity.ok().build();
    }
}
