package com.wedding.invite.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

/**
 * Stores uploaded photos/videos either on local disk (default - simplest for
 * local development) or on Cloudinary (used automatically whenever the
 * CLOUDINARY_URL environment variable is set - e.g. on a real deployment
 * where the local disk isn't persistent between restarts).
 */
@Service
public class FileStorageService {

    private final Path uploadRoot;
    private final Cloudinary cloudinary;

    private static final Set<String> ALLOWED_IMAGE_EXT = Set.of("jpg", "jpeg", "png", "webp", "gif");
    private static final Set<String> ALLOWED_VIDEO_EXT = Set.of("mp4", "webm", "mov");
    private static final Set<String> ALLOWED_AUDIO_EXT = Set.of("mp3", "ogg", "wav", "m4a");

    public FileStorageService(@Value("${app.upload.dir}") String uploadDir) {
        this.uploadRoot = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(uploadRoot);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory: " + uploadRoot, e);
        }

        String cloudinaryUrl = System.getenv("CLOUDINARY_URL");
        this.cloudinary = (cloudinaryUrl != null && !cloudinaryUrl.isBlank())
                ? new Cloudinary(cloudinaryUrl)
                : null;
    }

    public boolean usingCloudStorage() {
        return cloudinary != null;
    }

    public String storeImage(MultipartFile file) {
        return store(file, ALLOWED_IMAGE_EXT, "الملف لازم يكون صورة (jpg, png, webp, gif)");
    }

    public String storeVideo(MultipartFile file) {
        return store(file, ALLOWED_VIDEO_EXT, "الملف لازم يكون فيديو (mp4, webm, mov)");
    }

    public String storeAudio(MultipartFile file) {
        return store(file, ALLOWED_AUDIO_EXT, "الملف لازم يكون صوت (mp3, ogg, wav, m4a)");
    }

    private String store(MultipartFile file, Set<String> allowedExt, String errorMessage) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("الملف فارغ");
        }
        String original = StringUtils.cleanPath(file.getOriginalFilename() == null ? "" : file.getOriginalFilename());
        String ext = getExtension(original).toLowerCase();
        if (!allowedExt.contains(ext)) {
            throw new IllegalArgumentException(errorMessage);
        }

        if (cloudinary != null) {
            return storeToCloudinary(file);
        }
        return storeToDisk(file, ext);
    }

    @SuppressWarnings("unchecked")
    private String storeToCloudinary(MultipartFile file) {
        try {
            // "auto" lets Cloudinary detect image/video/audio itself - audio
            // is delivered through Cloudinary's video pipeline either way.
            Map<String, Object> options = ObjectUtils.asMap(
                    "resource_type", "auto",
                    "folder", "wedding-invite"
            );
            Map<String, Object> result = cloudinary.uploader().upload(file.getBytes(), options);
            Object url = result.get("secure_url");
            if (url == null) {
                throw new RuntimeException("Cloudinary لم يرجع رابط للملف");
            }
            return url.toString();
        } catch (IOException e) {
            throw new RuntimeException("فشل رفع الملف: " + e.getMessage(), e);
        }
    }

    private String storeToDisk(MultipartFile file, String ext) {
        String filename = UUID.randomUUID() + "." + ext;
        try {
            Path target = uploadRoot.resolve(filename).normalize();
            if (!target.getParent().equals(uploadRoot)) {
                throw new IllegalArgumentException("مسار ملف غير صالح");
            }
            Files.copy(file.getInputStream(), target);
            return "/uploads/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("فشل رفع الملف: " + e.getMessage(), e);
        }
    }

    public void deleteByUrl(String url) {
        if (url == null || !url.startsWith("/uploads/")) {
            // Cloudinary-hosted files (or null) are left as-is: deleting from
            // Cloudinary needs the stored public_id, which isn't persisted
            // separately - harmless for a low-volume wedding site.
            return;
        }
        String filename = url.substring("/uploads/".length());
        try {
            Path target = uploadRoot.resolve(filename).normalize();
            if (target.getParent().equals(uploadRoot)) {
                Files.deleteIfExists(target);
            }
        } catch (IOException ignored) {
        }
    }

    private String getExtension(String filename) {
        int i = filename.lastIndexOf('.');
        return i == -1 ? "" : filename.substring(i + 1);
    }

    public List<String> allowedImageExtensions() {
        return List.copyOf(ALLOWED_IMAGE_EXT);
    }
}
