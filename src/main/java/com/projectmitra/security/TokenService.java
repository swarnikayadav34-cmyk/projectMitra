package com.projectmitra.security;

import com.projectmitra.dto.Api.Token;
import com.projectmitra.entity.User;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TokenService {
    public static final String ISSUER = "projectmitra";
    private static final long TTL_SECONDS = 3600;
    private final JwtEncoder encoder;

    public Token issue(User user) {
        Instant now = Instant.now();
        var claims = JwtClaimsSet.builder().issuer(ISSUER).subject(user.getId().toString())
            .issuedAt(now).expiresAt(now.plusSeconds(TTL_SECONDS))
            .claim("ver", user.getTokenVersion()).build();
        var header = JwsHeader.with(MacAlgorithm.HS256).build();
        return new Token(encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue(),
            "Bearer", TTL_SECONDS);
    }
}
