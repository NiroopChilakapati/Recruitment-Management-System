[1mdiff --git a/recruitment-management-system/src/main/java/com/rms/recruitment_management_system/security/SecurityConfig.java b/recruitment-management-system/src/main/java/com/rms/recruitment_management_system/security/SecurityConfig.java[m
[1mindex eefdd4e..9c28515 100644[m
[1m--- a/recruitment-management-system/src/main/java/com/rms/recruitment_management_system/security/SecurityConfig.java[m
[1m+++ b/recruitment-management-system/src/main/java/com/rms/recruitment_management_system/security/SecurityConfig.java[m
[36m@@ -1,8 +1,6 @@[m
 [m
 package com.rms.recruitment_management_system.security;[m
 [m
[31m-import java.util.List;[m
[31m-[m
 import org.springframework.context.annotation.Bean;[m
 import org.springframework.context.annotation.Configuration;[m
 import org.springframework.http.HttpMethod;[m
[36m@@ -14,9 +12,6 @@[m [mimport org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;[m
 import org.springframework.security.crypto.password.PasswordEncoder;[m
 import org.springframework.security.web.SecurityFilterChain;[m
 import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;[m
[31m-import org.springframework.web.cors.CorsConfiguration;[m
[31m-import org.springframework.web.cors.CorsConfigurationSource;[m
[31m-import org.springframework.web.cors.UrlBasedCorsConfigurationSource;[m
 [m
 @Configuration[m
 public class SecurityConfig {[m
[36m@@ -47,33 +42,6 @@[m [mpublic class SecurityConfig {[m
         return http.build();[m
     }[m
 [m
[31m-    @Bean[m
[31m-    CorsConfigurationSource corsConfigurationSource() {[m
[31m-        CorsConfiguration configuration = new CorsConfiguration();[m
[31m-[m
[31m-        configuration.setAllowedOrigins(List.of([m
[31m-                "https://recruitment-management-system-57y.pages.dev",[m
[31m-                "https://8465a477.recruitment-management-system-57y.pages.dev"[m
[31m-        ));[m
[31m-[m
[31m-        configuration.setAllowedMethods(List.of([m
[31m-                "GET", "POST", "PUT", "DELETE", "OPTIONS"[m
[31m-        ));[m
[31m-[m
[31m-        configuration.setAllowedHeaders(List.of([m
[31m-                "Authorization", "Content-Type"[m
[31m-        ));[m
[31m-[m
[31m-        configuration.setAllowCredentials(false);[m
[31m-[m
[31m-        UrlBasedCorsConfigurationSource source =[m
[31m-                new UrlBasedCorsConfigurationSource();[m
[31m-[m
[31m-        source.registerCorsConfiguration("/**", configuration);[m
[31m-[m
[31m-        return source;[m
[31m-    }[m
[31m-[m
     @Bean[m
     PasswordEncoder passwordEncoder() {[m
         return new BCryptPasswordEncoder();[m
