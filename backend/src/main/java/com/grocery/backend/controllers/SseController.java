package com.grocery.backend.controllers;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import com.grocery.backend.models.BaseUser;
import com.grocery.backend.services.sellerservice.SellerService;
import com.grocery.backend.services.sseservice.SseService;
import com.grocery.backend.services.sseservice.SseServicePublic;
import com.grocery.backend.services.userservice.UserService;
import com.grocery.backend.utilities.JWTUtilities;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api")
public class SseController {
    private final SseService sseService;
    private final SseServicePublic sseServicePublic;
    private final UserService userService;
    private final SellerService sellerService;
    private final JWTUtilities utilities;
    private final Map<String, Function<String, Optional<? extends BaseUser>>> fetchUser;

    public SseController(SseService sseService, SseServicePublic sseServicePublic, UserService userService,
            SellerService sellerService, JWTUtilities utilities) {
        this.sseService = sseService;
        this.sseServicePublic = sseServicePublic;
        this.userService = userService;
        this.sellerService = sellerService;
        this.utilities = utilities;
        this.fetchUser = Map.of("SELLER", this.sellerService::findByEmail, "USER",
                this.userService::findByEmail);
    }

    @GetMapping(value = "/public/sse/guest", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter subscribeGuest() {
        SseEmitter emitter = new SseEmitter(0L); // no timeout
        return sseServicePublic.subscribeEmitter(emitter);
    }

    @GetMapping(value = "/app/sse/subscribe/{id}", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter subscribeUser(HttpServletRequest request, @PathVariable String id) {

        SseEmitter emitter = new SseEmitter(0L); // no timeout
        try {

            String token = this.utilities.extractToken(request);
            if (token == null || !utilities.validate(token)) {
                emitter.complete();
                return emitter;
            }

            List<String> emailAndRole = this.utilities.extractEmailAndRole(token);
            Optional<? extends BaseUser> user = fetchUser.get(emailAndRole.get(1)).apply(emailAndRole.get(0));

            if (user.isEmpty()) {
                emitter.complete();
                return emitter;
            }

            return sseService.createOrReplaceEmitter(user.get().getId(), emitter);

        } catch (Exception e) {
            emitter.complete();
            return emitter;
        }

    }

}