package com.wedding.invite.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class GuestMessageRequest {

    @NotBlank(message = "الاسم مطلوب")
    @Size(max = 100, message = "الاسم طويل جداً")
    private String guestName;

    @NotBlank(message = "الرسالة مطلوبة")
    @Size(max = 500, message = "الرسالة طويلة جداً (٥٠٠ حرف كحد أقصى)")
    private String message;

    public String getGuestName() { return guestName; }
    public void setGuestName(String guestName) { this.guestName = guestName; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
