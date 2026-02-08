package com.grocery.backend.services.sseservice;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Service
public class SseService {

    private final Map<String, SseEmitter> emitters = new ConcurrentHashMap<>();

    public SseEmitter createOrReplaceEmitter(String user, SseEmitter emitter) {

        SseEmitter old = emitters.remove(user);
        if (old != null) {
            old.complete();
        }

        emitter.onCompletion(() -> emitters.remove(user));
        emitter.onTimeout(() -> emitters.remove(user));
        emitter.onError(e -> emitters.remove(user));
        emitters.put(user, emitter);

        return emitter;
    }

    @SuppressWarnings("null")
    public void sendEmitterEvent(String user, String name, Object object) {
        SseEmitter emitter = emitters.get(user);
        if (emitter == null)
            return;
        try {
            emitter.send(SseEmitter.event().name(name).data(object).build());
        } catch (Exception e) {
            emitters.remove(user);
        }
    }

    public void complete(String user) {
        SseEmitter emitter = emitters.remove(user);
        if (emitter != null) {
            emitter.complete();
        }
    }

    public Map<String, SseEmitter> getEmitters() {
        return emitters;
    }

    public void remove(String user) {
        emitters.remove(user);
    }
}
