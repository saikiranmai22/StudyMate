package com.studymate.studymate.user.dto;

public record UserProfileResponse(
        String username,
        String email,
        String phone,
        String role
) {
}
