CREATE TABLE user_ai_usage (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    usage_date DATE NOT NULL,
    chat_requests INT NOT NULL DEFAULT 0,
    document_uploads INT NOT NULL DEFAULT 0,

    PRIMARY KEY (id),

    CONSTRAINT fk_user_ai_usage_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT uk_user_ai_usage_user_date
        UNIQUE (user_id, usage_date)
);