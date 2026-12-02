
package com.studymate.studymate.user.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.TOO_MANY_REQUESTS)
public class AiUsageLimitExceededException extends RuntimeException {

    public AiUsageLimitExceededException(String message) {
        super(message);
    }
}
