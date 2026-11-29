package com.studymate.studymate.document.dto;

public record RetrievedChunkResponse(
        Long chunkId,
        Long documentId,
        String documentName,
        String content,
        Integer pageStart,
        Integer pageEnd,
        Double similarityScore
) {
}
