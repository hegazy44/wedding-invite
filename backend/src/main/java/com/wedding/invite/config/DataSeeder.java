package com.wedding.invite.config;

import com.wedding.invite.entity.AdminUser;
import com.wedding.invite.entity.WeddingInfo;
import com.wedding.invite.repository.AdminUserRepository;
import com.wedding.invite.repository.WeddingInfoRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Seeds a default admin account and example wedding content on first run,
 * so the site is fully viewable/editable immediately after deployment.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final WeddingInfoRepository weddingInfoRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.default-username}")
    private String defaultUsername;

    @Value("${app.admin.default-password}")
    private String defaultPassword;

    public DataSeeder(AdminUserRepository adminUserRepository,
                       WeddingInfoRepository weddingInfoRepository,
                       PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.weddingInfoRepository = weddingInfoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.count() == 0) {
            AdminUser admin = new AdminUser(defaultUsername, passwordEncoder.encode(defaultPassword));
            adminUserRepository.save(admin);
            System.out.println("==================================================");
            System.out.println(" تم إنشاء حساب أدمن افتراضي:");
            System.out.println(" Username: " + defaultUsername);
            System.out.println(" Password: " + defaultPassword);
            System.out.println(" غيّر كلمة المرور فوراً من صفحة الإعدادات بعد الدخول!");
            System.out.println("==================================================");
        }

        if (weddingInfoRepository.count() == 0) {
            WeddingInfo info = new WeddingInfo();
            info.setId(1L);
            info.setGroomNameAr("يوسف");
            info.setGroomNameEn("Youssef");
            info.setBrideNameAr("آية");
            info.setBrideNameEn("Aya");
            info.setGroomFatherAr("إدريس حسني");
            info.setGroomFatherEn("Idris Hasni");
            info.setBrideFatherAr("عبدالرحمن فكري");
            info.setBrideFatherEn("Abdel Rahman Fakri");
            info.setWelcomeMessageAr("بكل حب وفرحة، بندعوكم تشاركونا أجمل لحظة في حياتنا ونبتدي مع بعض فصل جديد إن شاء الله");
            info.setWelcomeMessageEn("With love and joy, we invite you to share the most beautiful moment of our lives as we begin a new chapter together");
            info.setWeddingDate(LocalDate.of(2026, 6, 20));
            info.setStartTime(LocalTime.of(19, 0));
            info.setEndTime(LocalTime.of(23, 0));
            info.setVenueNameAr("قاعة الماسة - دار المهندسين");
            info.setVenueNameEn("Diamond Hall, Engineers House");
            info.setVenueAddressAr("حلوان، القاهرة");
            info.setVenueAddressEn("Helwan, Cairo");
            info.setMapsEmbedUrl("https://www.google.com/maps?q=Engineers+House+Helwan+Cairo&output=embed");
            info.setMapsLinkUrl("https://www.google.com/maps?q=Engineers+House+Helwan+Cairo");
            info.setDressCodeAr("البسوا اللي مريح لكم");
            info.setDressCodeEn("Wear whatever suits you");
            info.setWhatsappNumber("+201000000000");
            weddingInfoRepository.save(info);
        }
    }
}
