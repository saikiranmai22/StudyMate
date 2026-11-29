
CREATE TABLE conversation_documents (
    conversation_id BIGINT NOT NULL,
    document_id BIGINT NOT NULL,

    PRIMARY KEY (conversation_id, document_id),

    CONSTRAINT fk_conversation_documents_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_conversation_documents_document
        FOREIGN KEY (document_id)
        REFERENCES documents(id)
        ON DELETE CASCADE,

    INDEX idx_conversation_documents_document
        (document_id)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;
