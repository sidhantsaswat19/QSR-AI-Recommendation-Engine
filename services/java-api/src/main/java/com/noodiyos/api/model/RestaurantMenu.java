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

    public Long getId() {
        return id;
    }
    public String getItemName() {
        return itemName;
    }
    public String getFlavorProfile() {
        return flavorProfile;
    }
    public Double getPrice() {
        return price;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public void setItemName(String itemName) {
        this.itemName = itemName;
    }
    public void setFlavorProfile(String flavorProfile) {
        this.flavorProfile = flavorProfile;
    }
    public void setPrice(Double price) {
        this.price = price;
    }
}