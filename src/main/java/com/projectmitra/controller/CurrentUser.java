package com.projectmitra.controller;

import org.springframework.security.oauth2.jwt.Jwt;

final class CurrentUser {
    private CurrentUser() {}

    static long id(Jwt jwt) {
        return Long.parseLong(jwt.getSubject());
    }
}
