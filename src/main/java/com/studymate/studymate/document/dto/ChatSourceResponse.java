package com.studymate.studymate.document.dto;

public record ChatSourceResponse(
        Long chunkId,
        Long documentId,
        String documentName,
        Integer pageStart,
        Integer pageEnd,
        Double similarityScore
) {
}
