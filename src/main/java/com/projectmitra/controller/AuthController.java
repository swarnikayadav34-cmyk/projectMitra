package com.projectmitra.controller;

import com.projectmitra.dto.Api.*;
import com.projectmitra.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.web.PagedModel;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import static com.projectmitra.controller.CurrentUser.id;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService auth;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(security = {})
    public Account register(@Valid @RequestBody Register input) {
        return auth.register(input);
    }

    @PostMapping("/login")
    @Operation(security = {})
    public Token login(@Valid @RequestBody Login input) {
        return auth.login(input);
    }

    @GetMapping("/me")
    public Account me(@AuthenticationPrincipal Jwt jwt) {
        return auth.me(id(jwt));
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(@AuthenticationPrincipal Jwt jwt) {
        auth.logout(id(jwt), ((Number) jwt.getClaims().get("ver")).longValue());
    }
}
