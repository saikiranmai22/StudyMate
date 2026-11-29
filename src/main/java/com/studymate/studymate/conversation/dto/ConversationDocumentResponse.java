package com.studymate.studymate.conversation.dto;

import com.studymate.studymate.document.entity.DocumentStatus;

public record ConversationDocumentResponse(
        Long id,
        String originalFilename,
        DocumentStatus status
) {
}
