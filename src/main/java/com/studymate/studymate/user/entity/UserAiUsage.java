
package com.studymate.studymate.user.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(
        name = "user_ai_usage",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_user_ai_usage_user_date",
                        columnNames = {"user_id", "usage_date"}
                )
        }
)
public class UserAiUsage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "usage_date", nullable = false)
    private LocalDate usageDate;

    @Column(name = "chat_requests", nullable = false)
    private int chatRequests = 0;

    @Column(name = "document_uploads", nullable = false)
    private int documentUploads = 0;

    protected UserAiUsage() {
    }

    public UserAiUsage(User user, LocalDate usageDate) {
        this.user = user;
        this.usageDate = usageDate;
    }

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public LocalDate getUsageDate() {
        return usageDate;
    }

    public int getChatRequests() {
        return chatRequests;
    }

    public int getDocumentUploads() {
        return documentUploads;
    }
}
