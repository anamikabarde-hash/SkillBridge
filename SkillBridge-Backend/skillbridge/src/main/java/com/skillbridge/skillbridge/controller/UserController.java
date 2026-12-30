package com.skillbridge.skillbridge.controller;

import com.skillbridge.skillbridge.entity.User;
import com.skillbridge.skillbridge.service.UserService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.Map;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://skill-bridge-phi-six.vercel.app",
    "https://skill-bridge-git-main-anamika-03cf.vercel.app",
    "https://skill-bridge-dp1xjwfs7-anamika-03cf.vercel.app"
})
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Register API
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            User registeredUser = userService.registerUser(user);
            registeredUser.setPassword(null);
            return ResponseEntity.ok(registeredUser);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Login API
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @RequestBody Map<String, String> loginData) {
        try {
            String email = loginData.get("email");
            String password = loginData.get("password");

            User user = userService.loginUser(email, password);
            user.setPassword(null);

            return ResponseEntity.ok(user);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Update Teaching Skills API
    @PutMapping("/{id}/teaching-skills")
    public ResponseEntity<?> updateTeachingSkills(
            @PathVariable Long id,
            @RequestBody List<String> skills) {

        try {
            User updatedUser =
                    userService.updateTeachingSkills(id, skills);

            updatedUser.setPassword(null);

            return ResponseEntity.ok(updatedUser);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
    // Update Learning Skills API
@PutMapping("/{id}/learning-skills")
public ResponseEntity<?> updateLearningSkills(
        @PathVariable Long id,
        @RequestBody List<String> skills) {

    try {
        User updatedUser =
                userService.updateLearningSkills(id, skills);

        updatedUser.setPassword(null);

        return ResponseEntity.ok(updatedUser);

    } catch (RuntimeException e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
// Update User Profile API
@PutMapping("/{id}/profile")
public ResponseEntity<?> updateProfile(
        @PathVariable Long id,
        @RequestBody Map<String, String> profileData) {

    try {
        String name = profileData.get("name");
        String email = profileData.get("email");

        User updatedUser =
                userService.updateProfile(id, name, email);

        updatedUser.setPassword(null);

        return ResponseEntity.ok(updatedUser);

    } catch (RuntimeException e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
// Update User Bio API
@PutMapping("/{id}/bio")
public ResponseEntity<?> updateBio(
        @PathVariable Long id,
        @RequestBody Map<String, String> bioData) {

    try {
        String bio = bioData.get("bio");

        User updatedUser =
                userService.updateBio(id, bio);

        updatedUser.setPassword(null);

        return ResponseEntity.ok(updatedUser);

    } catch (RuntimeException e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
@PutMapping("/{id}/profile-photo")
public ResponseEntity<?> updateProfilePhoto(
        @PathVariable Long id,
        @RequestParam("file") MultipartFile file) {

    try {
        User user = userService.updateProfilePhoto(id, file);

        user.setPassword(null);

        return ResponseEntity.ok(user);

    } catch (Exception e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
@GetMapping("/{id}")
public ResponseEntity<?> getUserById(@PathVariable Long id) {

    try {
        User user = userService.getUserById(id);

        user.setPassword(null);

        return ResponseEntity.ok(user);

    } catch (RuntimeException e) {
        return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
    }
}
}