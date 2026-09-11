// package com.example.demo.controller;

// import com.example.demo.dto.AuthDTO;
// import com.example.demo.dto.RegisterRequest;
// import com.example.demo.service.AuthService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "http://localhost:3000")
// public class AuthController {

//     @Autowired
//     private AuthService authService;

//     @PostMapping("/register")
//     public ResponseEntity<String> register(@RequestBody RegisterRequest request) {
//         return ResponseEntity.ok(authService.register(request));
//     }

//  @PostMapping("/login")
// public ResponseEntity<String> login(@RequestBody AuthDTO.LoginRequest request) {
//     AuthDTO auth = new AuthDTO();
//     auth.setEmail(request.getEmail());
//     auth.setPassword(request.getPassword());
//     return ResponseEntity.ok(authService.login(auth));

//     }
// }
package com.example.demo.controller;

import com.example.demo.dto.AuthDTO;
import com.example.demo.dto.RegisterRequest;
import com.example.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request) {
        String result = authService.register(request);

        if ("Email already exists".equals(result)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(result);
        }

        return ResponseEntity.ok(result);
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody AuthDTO.LoginRequest request) {
        AuthDTO auth = new AuthDTO();
        auth.setEmail(request.getEmail());
        auth.setPassword(request.getPassword());

        String result = authService.login(auth);

        if ("Please register first".equals(result) || "Invalid credentials".equals(result)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(result);
        }

        return ResponseEntity.ok(result);
    }
}