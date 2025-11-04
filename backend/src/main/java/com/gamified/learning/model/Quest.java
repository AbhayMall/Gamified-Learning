// Quest.java
package com.gamified.learning.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;
//import java.util.Map;
@Data
@Document(collection = "quests")
public class Quest {
    @Id
    private String id;
    private String title;
    private String description;
    private List<QuestStep> steps;
    private Integer xpReward;
    private String difficulty;
    private List<String> prerequisites;
    private List<String> requiredLessonIds;
    private Boolean isActive = true;
    
    @Data
    public static class QuestStep {
        private String description;
        private String type; // LESSON_COMPLETION, QUIZ, etc.
        private String targetId; // lessonId or quizId
        private Boolean isCompleted = false;
    }
}