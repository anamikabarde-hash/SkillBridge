package com.skillbridge.skillbridge.service;

import com.skillbridge.skillbridge.entity.User;
import com.skillbridge.skillbridge.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import java.io.IOException;
import java.nio.file.StandardCopyOption;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Register User
    public User registerUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // Login User
    public User loginUser(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Email not registered!"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid password!");
        }

        return user;
    }
    // Update Teaching Skills
public User updateTeachingSkills(Long id, List<String> skills) {

    User user = userRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("User not found!"));

    user.setTeachSkills(skills);

    return userRepository.save(user);
}
// Update Learning Skills
public User updateLearningSkills(Long id, List<String> skills) {

    User user = userRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("User not found!"));

    user.setLearnSkills(skills);

    return userRepository.save(user);
}
// Update User Profile
public User updateProfile(Long id, String name, String email) {

    User user = userRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("User not found!"));

    if (!user.getEmail().equals(email)
            && userRepository.existsByEmail(email)) {

        throw new RuntimeException("Email already registered!");
    }

    user.setName(name);
    user.setEmail(email);

    return userRepository.save(user);
}
// Update User Bio
public User updateBio(Long id, String bio) {

    User user = userRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("User not found!"));

    user.setBio(bio);

    return userRepository.save(user);
}
public User updateProfilePhoto(Long id, MultipartFile file) throws IOException {

    User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found!"));

    if (file.isEmpty()) {
        throw new RuntimeException("Please select an image!");
    }

    // Create upload folder
    Path uploadPath = Paths.get("uploads/profile-photos");
    Files.createDirectories(uploadPath);

    // Generate unique filename
    String originalName = file.getOriginalFilename();
    String extension = "";

    if (originalName != null && originalName.contains(".")) {
        extension = originalName.substring(originalName.lastIndexOf("."));
    }

    String fileName = UUID.randomUUID() + extension;

    // Save image in server folder
    Path filePath = uploadPath.resolve(fileName);

    Files.copy(
        file.getInputStream(),
        filePath,
        StandardCopyOption.REPLACE_EXISTING
    );

    // Save image path in database
    user.setProfilePhoto("/uploads/profile-photos/" + fileName);

    return userRepository.save(user);
}
public User getUserById(Long id) {
    return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found!"));
}
}