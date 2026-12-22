package com.skillbridge.skillbridge.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;
    private String bio;
    private String profilePhoto;

    @ElementCollection
    private List<String> teachSkills;

    @ElementCollection
    private List<String> learnSkills;

    // Default Constructor
    public User() {
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<String> getTeachSkills() {
        return teachSkills;
    }

    public void setTeachSkills(List<String> teachSkills) {
        this.teachSkills = teachSkills;
    }

    public List<String> getLearnSkills() {
        return learnSkills;
    }

    public void setLearnSkills(List<String> learnSkills) {
        this.learnSkills = learnSkills;
    }
    public String getBio() {
    return bio;
}

public void setBio(String bio) {
    this.bio = bio;
}
public String getProfilePhoto() {
    return profilePhoto;
}

public void setProfilePhoto(String profilePhoto) {
    this.profilePhoto = profilePhoto;
}
}
