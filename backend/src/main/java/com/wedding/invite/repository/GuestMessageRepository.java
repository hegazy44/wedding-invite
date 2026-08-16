package com.wedding.invite.repository;

import com.wedding.invite.entity.GuestMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface GuestMessageRepository extends JpaRepository<GuestMessage, Long> {
    List<GuestMessage> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
