package com.wedding.invite.controller;

import com.wedding.invite.dto.GuestMessageRequest;
import com.wedding.invite.entity.GuestMessage;
import com.wedding.invite.repository.GuestMessageRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class GuestMessageController {

    private static final int MAX_MESSAGES_RETURNED = 300;

    private final GuestMessageRepository repository;

    public GuestMessageController(GuestMessageRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/messages")
    public List<GuestMessage> list() {
        return repository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, MAX_MESSAGES_RETURNED));
    }

    @PostMapping("/messages")
    public ResponseEntity<GuestMessage> create(@Valid @RequestBody GuestMessageRequest request) {
        GuestMessage saved = repository.save(
                new GuestMessage(request.getGuestName().trim(), request.getMessage().trim())
        );
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/admin/messages/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
