package com.projectmitra.service;

import com.projectmitra.dto.Api.*;
import com.projectmitra.entity.User;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.UserRepository;
import com.projectmitra.security.TokenService;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder passwords;
    private final TokenService tokens;

    @Transactional
    public Account register(Register input) {
        String email = normalize(input.email());
        if (users.findByEmail(email).isPresent()) throw ApiException.conflict("Email is already registered");
        checkPasswordLength(input.password());
        var user = new User();
        user.setName(input.name().strip());
        user.setEmail(email);
        user.setPasswordHash(passwords.encode(input.password()));
        return account(users.save(user));
    }

    @Transactional(readOnly = true)
    public Token login(Login input) {
        checkPasswordLength(input.password());
        var user = users.findByEmail(normalize(input.email())).orElseThrow(ApiException::credentials);
        if (!passwords.matches(input.password(), user.getPasswordHash())) throw ApiException.credentials();
        return tokens.issue(user);
    }

    @Transactional(readOnly = true)
    public Account me(long id) {
        return account(users.findById(id).orElseThrow(() -> ApiException.missing("Account")));
    }

    @Transactional
    public void logout(long id, long version) {
        var user = users.lockById(id).orElseThrow(() -> ApiException.missing("Account"));
        if (user.getTokenVersion() == version) user.setTokenVersion(version + 1);
    }

    static String normalize(String value) {
        return value.strip().toLowerCase(Locale.ROOT);
    }

    private void checkPasswordLength(String value) {
        if (value.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw ApiException.invalid("Password cannot exceed 72 UTF-8 bytes");
        }
    }

    private Account account(User user) {
        return new Account(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }
}
