package com.studymate.studymate.user.controller;

import com.studymate.studymate.auth.security.CustomUserDetails;
import com.studymate.studymate.user.dto.UserProfileResponse;
import com.studymate.studymate.user.entity.User;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.lang.classfile.CustomAttribute;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getCurrentUser(@AuthenticationPrincipal CustomUserDetails userDetails){
        User user= userDetails.getUser();
        UserProfileResponse response= new UserProfileResponse(
                user.getUsername(),
                user.getEmail(),
                user.getPhone(),
                user.getRole().name()
        );
        return ResponseEntity.ok(response);
    }
}
