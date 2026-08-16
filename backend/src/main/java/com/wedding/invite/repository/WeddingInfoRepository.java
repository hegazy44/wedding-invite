package com.wedding.invite.repository;

import com.wedding.invite.entity.WeddingInfo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WeddingInfoRepository extends JpaRepository<WeddingInfo, Long> {
}
