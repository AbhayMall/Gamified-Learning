// BadgeController.java
package com.gamified.learning.controller;

import com.gamified.learning.dto.ApiResponse;
import com.gamified.learning.model.Badge;
import com.gamified.learning.service.BadgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/badges")
@RequiredArgsConstructor
public class BadgeController {
    private final BadgeService badgeService;

    @GetMapping
    public ResponseEntity<ApiResponse> getAllBadges() {
        try {
            List<Badge> badges = badgeService.getAllBadges();
            return ResponseEntity.ok(ApiResponse.success("Badges fetched successfully", badges));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/user")
    public ResponseEntity<ApiResponse> getUserBadges(@RequestHeader("Authorization") String token) {
        try {
            String userId = extractUserIdFromToken(token);
            List<Badge> badges = badgeService.getUserBadges(userId);
            return ResponseEntity.ok(ApiResponse.success("User badges fetched successfully", badges));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    private String extractUserIdFromToken(String token) {
        // Implement token extraction logic
        return "user-id-from-token";
    }
}