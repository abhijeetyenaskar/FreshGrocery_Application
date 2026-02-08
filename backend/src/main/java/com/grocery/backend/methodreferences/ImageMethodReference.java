package com.grocery.backend.methodreferences;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

import org.springframework.stereotype.Service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.grocery.backend.records.ImageResponse;
import com.grocery.backend.services.sseservice.SseService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ImageMethodReference {

    private final Cloudinary cloudinary;
    private final SseService sseService;
    private final int MAX_RETRIES = 3;
    private final long BASE_DELAY_MS = 1000; // 1s base

    public CompletableFuture<ImageResponse> uploadImageAsync(byte[] fileByteArray, String folder, String sessionId)
            throws IOException {

        return CompletableFuture.supplyAsync(() -> {
            int attempt = 0;
            while (true) {
                try {
                    attempt++;
                    @SuppressWarnings("rawtypes")
                    Map result = this.cloudinary.uploader().upload(fileByteArray, ObjectUtils.asMap(
                            "folder", folder,
                            "resource_type", "auto"));
                    this.sseService.sendEmitterEvent(sessionId, "IMAGE_SECURE", "Image Uploaded");
                    return new ImageResponse((String) result.get("public_id"), (String) result.get("secure_url"));
                } catch (IOException | RuntimeException ex) {
                    if (attempt >= MAX_RETRIES) {
                        this.sseService.sendEmitterEvent(sessionId, "IMAGE_SECURE", "Upload failed After 3 Attempts");
                        throw new RuntimeException(
                                "Upload failed after " + attempt + " attempts: " + ex.getMessage(),
                                ex);
                    }
                    long backoff = (long) (BASE_DELAY_MS * Math.pow(2, attempt - 1));
                    try {
                        Thread.sleep(backoff);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        throw new RuntimeException("Upload interrupted", ie);
                    }
                }
            }
        });
    }

    public CompletableFuture<String> deleteImageAsync(String publicId, String sessionId) {

        return CompletableFuture.supplyAsync(() -> {
            int attempt = 0;
            while (true) {
                try {
                    attempt++;
                    // Upload bytes (safe and straightforward)
                    @SuppressWarnings("unchecked")
                    Map<String, Object> destroy = this.cloudinary.uploader().destroy(publicId, ObjectUtils.asMap(
                            "resource_type", "auto"));
                    this.sseService.sendEmitterEvent(sessionId, "PRODUCT_IMAGE", "Image Deleted!!");
                    String result = (String) destroy.get("result");

                    if ("ok".equals(result)) {
                        sseService.sendEmitterEvent(sessionId, "PRODUCT_DELETE", "Image Deleted Successfully!");
                    }
                    return result;

                } catch (IOException | RuntimeException ex) {
                    if (attempt >= MAX_RETRIES) {
                        throw new RuntimeException(
                                "Delete failed after " + attempt + " attempts: " + ex.getMessage(),
                                ex);
                    }
                    // exponential backoff
                    long backoff = (long) (BASE_DELAY_MS * Math.pow(2, attempt - 1));
                    try {
                        Thread.sleep(backoff);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        throw new RuntimeException("Delete interrupted", ie);
                    }
                }
            }
        });
    }
}
