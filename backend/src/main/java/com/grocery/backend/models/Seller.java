package com.grocery.backend.models;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Builder
@Document(collection = "Grocery_Seller")
@CompoundIndexes({
        @CompoundIndex(name = "unique_seller_email_idx", def = "{'email': 1}", unique = true)
})
public class Seller implements BaseUser {

    @Id
    private String sellerId;
    private String name;
    @Indexed(unique = true)
    private String email;
    private String password;
    @Builder.Default
    private String role = "SELLER";
    private String tokenHash;
    private LocalDateTime expiryTime;
    private LocalDateTime joinedAt;

    public String getId() {
        return this.sellerId;
    }

}
