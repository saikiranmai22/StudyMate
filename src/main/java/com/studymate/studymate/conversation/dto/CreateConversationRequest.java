package com.studymate.studymate.conversation.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

public record CreateConversationRequest(
        @Size(max = 200, message = "Title cannot exceed 200 characters")
        String title,

        @NotEmpty(message = "Select at least one document")
        @Size(
                max = 50,
                message = "You can select at most 50 documents"
        )
        List<Long> documentIds
) {
}
