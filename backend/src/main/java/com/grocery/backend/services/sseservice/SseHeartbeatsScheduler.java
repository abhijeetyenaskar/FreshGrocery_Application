package com.grocery.backend.services.sseservice;

import java.io.IOException;

import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@EnableScheduling
@RequiredArgsConstructor
public class SseHeartbeatsScheduler {

    private final SseService sseService;
    private final SseServicePublic sseServicePublic;

    @Scheduled(fixedRate = 17000)
    public void sendHeartbeatPublicSse() {

        sseServicePublic.getEmitters().forEach(sse -> {
            try {
               sse.send("G:");
            } catch (IOException e) {
                sseServicePublic.remove(sse);
            } catch (Exception e) {
                sseServicePublic.remove(sse);
            }
        });

    }

    @Scheduled(fixedRate = 15000)
    public void sendHeartbeat() {
        sseService.getEmitters().forEach((user, emitter) -> {
            try {
                emitter.send("A:");
            } catch (IOException e) {
                sseService.remove(user);
            }
        });
    }

}