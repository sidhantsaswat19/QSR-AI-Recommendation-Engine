package com.noodiyos.api.model;
import jakarta.persistence.*;

@Entity
@Table(name = "restaurant_menu")
public class RestaurantMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String itemName;
    private String flavorProfile;
    private Double price;

    private Long getId() {
        return id;
    }
    private String getItemName() {
        return itemName;
    }
    private String getFlavorProfile() {
        return flavorProfile;
    }
    private Double getPrice() {
        return price;
    }
    private void setId(Long id) {
        this.id = id;
    }
    private void setItemName(String itemName) {
        this.itemName = itemName;
    }
    private void setFlavorProfile(String flavorProfile) {
        this.flavorProfile = flavorProfile;
    }
    private void setPrice(Double price) {
        this.price = price;
    }
}