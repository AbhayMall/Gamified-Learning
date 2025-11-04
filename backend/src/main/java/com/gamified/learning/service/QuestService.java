// QuestService.java
package com.gamified.learning.service;

import com.gamified.learning.model.Quest;
import com.gamified.learning.repository.QuestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class QuestService {
    private final QuestRepository questRepository;

    public List<Quest> getAllQuests() {
        return questRepository.findByIsActiveTrue();
    }

    public Quest getQuestById(String id) {
        return questRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quest not found"));
    }

    public Quest createQuest(Quest quest) {
        return questRepository.save(quest);
    }

    public Quest updateQuest(String id, Quest questDetails) {
        Quest quest = getQuestById(id);
        quest.setTitle(questDetails.getTitle());
        quest.setDescription(questDetails.getDescription());
        quest.setSteps(questDetails.getSteps());
        quest.setXpReward(questDetails.getXpReward());
        quest.setDifficulty(questDetails.getDifficulty());
        quest.setPrerequisites(questDetails.getPrerequisites());
        return questRepository.save(quest);
    }

    public void deleteQuest(String id) {
        Quest quest = getQuestById(id);
        quest.setIsActive(false);
        questRepository.save(quest);
    }
}