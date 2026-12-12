package com.projectmitra.exception;

import jakarta.validation.ConstraintViolationException;
import java.time.Instant;
import java.util.List;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.method.annotation.HandlerMethodValidationException;

@Slf4j
@RestControllerAdvice
public class ApiErrors {
    public record ErrorBody(Instant timestamp, int status, String message, List<String> details) {}
    public static ErrorBody body(HttpStatus status, String message, List<String> details) {
        return new ErrorBody(Instant.now(), status.value(), message, details);
    }

    @ExceptionHandler(ApiException.class)
    ResponseEntity<ErrorBody> api(ApiException ex) {
        return response(ex.status(), ex.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ErrorBody> validation(MethodArgumentNotValidException ex) {
        var details = ex.getBindingResult().getFieldErrors().stream()
            .map(error -> error.getField() + ": " + error.getDefaultMessage()).toList();
        return ResponseEntity.badRequest().body(body(HttpStatus.BAD_REQUEST, "Validation failed", details));
    }

    @ExceptionHandler({HttpMessageNotReadableException.class, MethodArgumentTypeMismatchException.class,
        ConstraintViolationException.class, HandlerMethodValidationException.class,
        org.springframework.web.bind.MissingServletRequestParameterException.class})
    ResponseEntity<ErrorBody> malformed(Exception ex) {
        return response(HttpStatus.BAD_REQUEST, "Invalid request body or parameters");
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    ResponseEntity<ErrorBody> integrity(DataIntegrityViolationException ex) {
        return response(HttpStatus.CONFLICT, "Request conflicts with stored data");
    }

    @ExceptionHandler(DataAccessException.class)
    ResponseEntity<ErrorBody> database(DataAccessException ex) {
        log.error("Database operation failed", ex);
        return response(HttpStatus.INTERNAL_SERVER_ERROR, "Database operation failed");
    }

    private ResponseEntity<ErrorBody> response(HttpStatus status, String message) {
        return ResponseEntity.status(status).body(body(status, message, List.of()));
    }
}
