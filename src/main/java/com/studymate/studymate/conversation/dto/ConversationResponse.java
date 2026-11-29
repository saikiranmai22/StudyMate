package com.studymate.studymate.conversation.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ConversationResponse(
        Long id,

        String title,

        LocalDateTime createdAt,

        LocalDateTime updatedAt,

        long messageCount,

        List<ConversationDocumentResponse> selectedDocuments
) {
}
