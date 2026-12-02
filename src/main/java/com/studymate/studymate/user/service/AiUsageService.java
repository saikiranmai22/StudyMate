
package com.studymate.studymate.user.service;

import com.studymate.studymate.user.exception.AiUsageLimitExceededException;
import com.studymate.studymate.user.repository.UserAiUsageRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Propagation;

import java.time.LocalDate;
import java.time.ZoneId;

@Service
public class AiUsageService {

    private final UserAiUsageRepository usageRepository;
    private final int chatDailyLimit;
    private final int documentUploadDailyLimit;
    private final String timeZone;

    public AiUsageService(
            UserAiUsageRepository usageRepository,
            @Value("${app.usage.chat-daily-limit:50}") int chatDailyLimit,
            @Value("${app.usage.document-upload-daily-limit:3}") int documentUploadDailyLimit,
            @Value("${app.usage.time-zone:Asia/Kolkata}") String timeZone
    ) {
        this.usageRepository = usageRepository;
        this.chatDailyLimit = chatDailyLimit;
        this.documentUploadDailyLimit = documentUploadDailyLimit;
        this.timeZone=timeZone;
    }

    private LocalDate today() {
        return LocalDate.now(ZoneId.of(timeZone));
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void consumeChatRequest(Long userId) {
        LocalDate date = today();

        usageRepository.ensureDailyRecord(userId, date);

        int updated = usageRepository.incrementChatIfBelowLimit(
                userId, date, chatDailyLimit
        );

        if (updated == 0) {
            throw new AiUsageLimitExceededException(
                    "You've reached your daily AI chat limit of "
                            + chatDailyLimit + " responses. Please try again tomorrow."
            );
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void consumeDocumentUpload(Long userId) {
        LocalDate date = today();

        usageRepository.ensureDailyRecord(userId, date);

        int updated = usageRepository.incrementUploadsIfBelowLimit(
                userId, date, documentUploadDailyLimit
        );

        if (updated == 0) {
            throw new AiUsageLimitExceededException(
                    "You've reached your daily PDF upload limit of "
                            + documentUploadDailyLimit + " documents. Please try again tomorrow."
            );
        }
    }
}
