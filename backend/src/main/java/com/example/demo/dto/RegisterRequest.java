// package com.example.demo.dto;

// import io.swagger.v3.oas.annotations.media.Schema;

// public class RegisterRequest {

//     @Schema(example = "user@gmail.com")
//     private String email;

//     @Schema(example = "password123")
//     private String password;

//     @Schema(
//         description = "Role of the user",
//         example = "USER",
//         allowableValues = {"USER", "ADMIN"}
//     )
//     private String role;

//     public RegisterRequest() {
//     }

//     public RegisterRequest(String email, String password, String role) {
//         this.email = email;
//         this.password = password;
//         this.role = role;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public String getRole() {
//         return role;
//     }

//     public void setRole(String role) {
//         this.role = role;
//     }
// }
package com.example.demo.dto;

import io.swagger.v3.oas.annotations.media.Schema;

public class RegisterRequest {

    @Schema(example = "user@gmail.com")
    private String email;

    @Schema(example = "password123")
    private String password;

    @Schema(
        description = "Role of the user",
        example = "USER",
        allowableValues = {"USER", "ADMIN"}
    )
    private String role;

    public RegisterRequest() {
    }

    public RegisterRequest(String email, String password, String role) {
        this.email = email;
        this.password = password;
        this.role = role;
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

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}