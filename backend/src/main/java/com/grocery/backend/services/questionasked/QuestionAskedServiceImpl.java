package com.grocery.backend.services.questionasked;

import java.util.List;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.QuestionsAsked;
import com.grocery.backend.repositories.QuestionAskedRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class QuestionAskedServiceImpl implements QuestionAskedService {

    private final QuestionAskedRepository questionAskedRepository;

    @SuppressWarnings("null")
    @Override
    public QuestionsAsked createNewQuestionAsked(QuestionsAsked questionsAsked) {
        return this.questionAskedRepository.save(questionsAsked);
    }

    @Override
    public List<QuestionsAsked> getAllQuestionsAsked() {
        return this.questionAskedRepository.findAll();
    }

    @Override
    public QuestionsAsked getQuestionAskedByEmail(String email) {
        return this.questionAskedRepository.findByEmail(email).orElse(null);
    }

}
