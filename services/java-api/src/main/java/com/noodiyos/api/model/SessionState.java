package com.noodiyos.api.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "session_states")
public class SessionState {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String currentMood;
    private LocalDateTime timeStamp = LocalDateTime.now();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }
    public void setUser(User user) {
        this.user = user;
    }
    public String getCurrentMood() {
        return currentMood;
    }
    public void setCurrentMood(String currentMood) {
        this.currentMood = currentMood;
    }
}