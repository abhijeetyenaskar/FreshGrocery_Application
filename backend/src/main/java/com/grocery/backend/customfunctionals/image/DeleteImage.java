package com.grocery.backend.customfunctionals.image;

import java.util.concurrent.CompletableFuture;

@FunctionalInterface
public interface DeleteImage {

    CompletableFuture<String> deleteImage(String publicId, String id);

}
