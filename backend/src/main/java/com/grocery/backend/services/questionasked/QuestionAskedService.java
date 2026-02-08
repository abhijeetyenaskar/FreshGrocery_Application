package com.grocery.backend.services.questionasked;

import java.util.List;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.QuestionsAsked;

@Service
public interface QuestionAskedService {

    public QuestionsAsked createNewQuestionAsked(QuestionsAsked questionsAsked);

    public List<QuestionsAsked> getAllQuestionsAsked();

    public QuestionsAsked getQuestionAskedByEmail(String email);
}
