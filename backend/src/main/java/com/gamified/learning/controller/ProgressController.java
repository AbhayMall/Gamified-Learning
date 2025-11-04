// ProgressController.java
package com.gamified.learning.controller;

import com.gamified.learning.dto.ApiResponse;
import com.gamified.learning.model.Progress;
import com.gamified.learning.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {
    private final ProgressService progressService;

    @PostMapping("/lessons/{lessonId}/complete")
    public ResponseEntity<ApiResponse> completeLesson(@PathVariable String lessonId, 
                                                     @RequestHeader("Authorization") String token) {
        try {
            // Extract user ID from token (you'll need to implement this)
            String userId = extractUserIdFromToken(token);
            Progress progress = progressService.completeLesson(userId, lessonId);
            return ResponseEntity.ok(ApiResponse.success("Lesson completed successfully", progress));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/user")
    public ResponseEntity<ApiResponse> getUserProgress(@RequestHeader("Authorization") String token) {
        try {
            String userId = extractUserIdFromToken(token);
            List<Progress> progress = progressService.getUserProgress(userId);
            return ResponseEntity.ok(ApiResponse.success("Progress fetched successfully", progress));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    private String extractUserIdFromToken(String token) {
        // Implement token extraction logic
        // This is a simplified version - you'll need proper JWT parsing
        return "user-id-from-token";
    }
}