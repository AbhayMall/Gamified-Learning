// QuestController.java
package com.gamified.learning.controller;

import com.gamified.learning.dto.ApiResponse;
import com.gamified.learning.model.Quest;
import com.gamified.learning.service.QuestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/quests")
@RequiredArgsConstructor
public class QuestController {
    private final QuestService questService;

    @GetMapping
    public ResponseEntity<ApiResponse> getAllQuests() {
        try {
            List<Quest> quests = questService.getAllQuests();
            return ResponseEntity.ok(ApiResponse.success("Quests fetched successfully", quests));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getQuestById(@PathVariable String id) {
        try {
            Quest quest = questService.getQuestById(id);
            return ResponseEntity.ok(ApiResponse.success("Quest fetched successfully", quest));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<ApiResponse> createQuest(@RequestBody Quest quest) {
        try {
            Quest createdQuest = questService.createQuest(quest);
            return ResponseEntity.ok(ApiResponse.success("Quest created successfully", createdQuest));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}