
package com.studymate.studymate.user.repository;

import com.studymate.studymate.user.entity.UserAiUsage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;

public interface UserAiUsageRepository
        extends JpaRepository<UserAiUsage, Long> {

    @Modifying
    @Query(value = """
            INSERT IGNORE INTO user_ai_usage
                (user_id, usage_date, chat_requests, document_uploads)
            VALUES (:userId, :usageDate, 0, 0)
            """, nativeQuery = true)
    int ensureDailyRecord(
            @Param("userId") Long userId,
            @Param("usageDate") LocalDate usageDate
    );

    @Modifying
    @Query(value = """
            UPDATE user_ai_usage
            SET chat_requests = chat_requests + 1
            WHERE user_id = :userId
              AND usage_date = :usageDate
              AND chat_requests < :limit
            """, nativeQuery = true)
    int incrementChatIfBelowLimit(
            @Param("userId") Long userId,
            @Param("usageDate") LocalDate usageDate,
            @Param("limit") int limit
    );

    @Modifying
    @Query(value = """
            UPDATE user_ai_usage
            SET document_uploads = document_uploads + 1
            WHERE user_id = :userId
              AND usage_date = :usageDate
              AND document_uploads < :limit
            """, nativeQuery = true)
    int incrementUploadsIfBelowLimit(
            @Param("userId") Long userId,
            @Param("usageDate") LocalDate usageDate,
            @Param("limit") int limit
    );
}
