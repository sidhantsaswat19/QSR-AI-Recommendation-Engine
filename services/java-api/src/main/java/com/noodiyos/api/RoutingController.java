package com.noodiyos.api;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.RestClientException;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/routing")
public class RoutingController {

    private final RestTemplate restTemplate = new RestTemplate();

    // Use Internal Docker DNS instead of localhost
    @Value("${AI_Bridge_URL}")
    private String nodeBridgeUrl;

    @PostMapping("/recommend")
    public ResponseEntity<String> getMenuRecommendation(@RequestBody String mockUserData) {
        try {
            // Attempt: pass data to the Node.js API Gateway
            String aiResponse = restTemplate.postForObject(nodeBridgeUrl, mockUserData, String.class);
            return ResponseEntity.ok(aiResponse);

        } catch (RestClientException e) {
            // FAULT TOLERANCE: Catch timeouts/connection refusals
            // Return a default, standardized menu recommendation so the frontend doesn't crash
            /*String defaultFallbackMenu = """
                {
                    "status": "degraded_service",
                    "error": "AI Engine Unreachable",
                    "recommendation": "Default: Classic Shoyu Ramen Bowl"
                }
                """;
            return ResponseEntity.ok(defaultFallbackMenu);*/
            throw e;
        }
    }
}