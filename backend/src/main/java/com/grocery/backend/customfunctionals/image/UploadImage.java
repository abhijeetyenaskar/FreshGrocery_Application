package com.grocery.backend.customfunctionals.image;

import java.io.IOException;
import java.util.concurrent.CompletableFuture;

import com.grocery.backend.records.ImageResponse;

@FunctionalInterface
public interface UploadImage {
    CompletableFuture<ImageResponse> uploadImage(byte[] image, String folder, String id) throws IOException;
}
