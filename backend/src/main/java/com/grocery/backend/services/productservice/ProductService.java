package com.grocery.backend.services.productservice;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.grocery.backend.customfunctionals.image.DeleteImage;
import com.grocery.backend.customfunctionals.image.UploadImage;
import com.grocery.backend.models.Product;
import com.grocery.backend.records.SellerProductResponse;

@Service
public interface ProductService {

        public List<Product> getProducts();

        public List<Product> getSellerProductsBySellerId(String sellerId);

        public Optional<Product> getProductByProductId(String productId);

        public Optional<Product> getByName(String name);

        public void deleteProductAsync(String productId, String public_id, String sessionId, DeleteImage deleteImage);

        public void saveProductAsync(byte[] fileByte, String folder, String sessionId, Product product,
                        UploadImage image) throws Exception;

        public Product updateProduct(Product product);

        public List<SellerProductResponse> getGroupedProductsBySeller();

}
