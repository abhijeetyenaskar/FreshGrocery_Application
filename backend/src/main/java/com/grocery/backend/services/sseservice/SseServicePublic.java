package com.grocery.backend.services.sseservice;

import java.io.IOException;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Service
public class SseServicePublic {

    private final Set<SseEmitter> emitters = ConcurrentHashMap.newKeySet();

    public SseEmitter subscribeEmitter(SseEmitter emitter) {
        emitter.onCompletion(() -> emitters.remove(emitter));
        emitter.onTimeout(() -> emitters.remove(emitter));
        emitter.onError(e -> emitters.remove(emitter));
        emitters.add(emitter);
        return emitter;
    }

    @SuppressWarnings("null")
    public void sendEvents(String eventName, Object productDto) {
        for (SseEmitter emitter : emitters) {
            try {
                emitter.send(
                        SseEmitter.event()
                                .name(eventName)
                                .data(productDto));
            } catch (IOException ex) {
                emitters.remove(emitter);
            } catch (Exception ex) {
                emitters.remove(emitter);
            }
        }
    }

    public Set<SseEmitter> getEmitters() {
        return emitters;
    }

    public void remove(SseEmitter sseEmitter) {
        emitters.remove(sseEmitter);
    }
}
