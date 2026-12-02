package com.studymate.studymate.document.service;

import com.studymate.studymate.document.dto.ChatRequest;
import com.studymate.studymate.document.dto.ChatResponse;
import com.studymate.studymate.document.dto.ChatSourceResponse;
import com.studymate.studymate.document.dto.RetrievedChunkResponse;
import com.studymate.studymate.document.entity.Document;
import com.studymate.studymate.document.entity.DocumentStatus;
import com.studymate.studymate.document.repository.DocumentRepository;
import com.studymate.studymate.user.entity.User;
import com.studymate.studymate.workspace.repository.WorkspaceRepository;
import org.springframework.stereotype.Service;
import com.studymate.studymate.user.service.AiUsageService;

import java.util.List;

@Service
public class DocumentChatService {
    private final DocumentRepository documentRepository;
    private final WorkspaceRepository workspaceRepository;
    private final DocumentRetrievalService retrievalService;
    private final DocumentPromptBuilder promptBuilder;
    private final GeminiChatClient geminiChatClient;
    private final AiUsageService aiUsageService;

    public DocumentChatService(DocumentRepository documentRepository, WorkspaceRepository workspaceRepository, DocumentRetrievalService retrievalService, DocumentPromptBuilder promptBuilder, GeminiChatClient geminiChatClient,
                               AiUsageService aiUsageService) {
        this.documentRepository = documentRepository;
        this.workspaceRepository = workspaceRepository;
        this.retrievalService = retrievalService;
        this.promptBuilder = promptBuilder;
        this.geminiChatClient = geminiChatClient;
        this.aiUsageService=aiUsageService;
    }

    // Keep existing single-document API working.
    public ChatResponse askQuestion(
            Long workspaceId,
            Long documentId,
            User user,
            ChatRequest request
    ) {

        return askQuestion(
                workspaceId,
                List.of(documentId),
                user,
                request
        );
    }

    public ChatResponse askQuestion(Long workspaceId, List<Long> documentIds, User user, ChatRequest request){
        //Verify workspace ownership
        workspaceRepository.findByIdAndUser_Id(workspaceId,user.getId()).orElseThrow(()-> new IllegalStateException("Workspace not found"));

        if (documentIds == null || documentIds.isEmpty()) {
            throw new IllegalArgumentException(
                    "At least one document is required"
            );
        }
        //Verify document belongs to this workspace
        List<Document> documents= documentRepository.findAllByIdInAndWorkspace_IdAndStatus(documentIds,workspaceId, DocumentStatus.COMPLETED);
        if (documents.size() != documentIds.stream().distinct().count()) {
            throw new IllegalArgumentException(
                    "One or more documents are invalid or unavailable"
            );
        }

        int topK= request.topk()==null?5:request.topk();

        //Retrieve relevant chunks
        List<RetrievedChunkResponse> chunks= retrievalService.retrievedChunkResponseList(documentIds,request.question(),topK);

        //Handle empty retrieval results
        if (chunks.isEmpty()){
            return new ChatResponse("I couldn't find relevant information " +
                    "in this document to answer your question.",
                    List.of());
        }
        //Build the grounded prompt
        String prompt= promptBuilder.builPRompt(request.question(), chunks);
        //Generate Gemini answer
        aiUsageService.consumeChatRequest(user.getId());

        String answer = geminiChatClient.generateAnswer(prompt);

        //Convert retrieved chunks into source DTOs
        List<ChatSourceResponse> sourceResponses= chunks.stream().map(chunk-> new ChatSourceResponse(
                chunk.chunkId(),
                chunk.documentId(),
                chunk.documentName(),
                chunk.pageStart(),
                chunk.pageEnd(),
                chunk.similarityScore()
        )).toList();

        //Return answer and sources
        return new ChatResponse(answer, sourceResponses);
    }
}
