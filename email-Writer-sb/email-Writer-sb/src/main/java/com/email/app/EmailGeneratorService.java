package com.email.app;

import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
// import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClient;
// import org.springframework.web.reactive.function.client.WebClient.RequestBodySpec;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

// import lombok.Value;

@Service
public class EmailGeneratorService {
    private final WebClient webClient;
    public EmailGeneratorService(WebClient webClient){
        this.webClient = webClient;
    }

    @Value("${gemini.Api.url}")
    private String geminiApiUrl;
    @Value("${gemini.Api.Key}")
    private String geminiApiKey;

    public String generateEmailReply(EmailRequest emailRequest){
        // build the prompt
        String prompt = buildPrompt(emailRequest);
        // this promt go to api
        // craft a request;
        Map<String , Object> requestBody = Map.of(
            "contents" , new Object[]{
                Map.of("parts" , new Object[]{
                    Map.of("text" , prompt)
                })
            }
        );
        // do request get response
        String response = webClient.post()
        .uri(geminiApiUrl + geminiApiKey).header("Content-Type", "application/json")
        .retrieve().bodyToMono(String.class).block();
        // and return response
        return extractResponseContent(response);
    }


    private String extractResponseContent(String response) {
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(response);
            return rootNode.path("candidates").get(0).path("content")
            .path("parts").get(0).path("text").asText();
        }
        catch(Exception e){
            return "Error processing request: "+e.getMessage();
        }
        // throw new UnsupportedOperationException("Unimplemented method 'extractResponseContent'");
    }

    private String buildPrompt(EmailRequest emailRequest) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("generate a professional email Reply for the following email content. Please do not add a subject line");
        if(emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()){
            prompt.append("use a ").append(emailRequest.getTone()).append("Tone. ");
        }
        prompt.append("\nOriginal email\n").append(emailRequest.getEmailContent());
        return prompt.toString();
    }
}