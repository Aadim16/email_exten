package com.email.app;
import lombok.*;

@Data
public class EmailRequest {
    private String emailContent;
    private String tone;
}
