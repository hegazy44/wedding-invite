package com.wedding.invite.config;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.io.IOException;

/**
 * Angular uses client-side routing (e.g. /admin/login, /admin). A hard
 * refresh on one of those URLs is a plain GET the server doesn't know about,
 * which normally ends up here via Spring Boot's default error handling.
 * If it looks like a client-side route (not an API/uploads call, not a
 * static file with an extension) we forward it to index.html so Angular's
 * router can take over; anything else returns a plain 404.
 */
@Controller
public class SpaController implements ErrorController {

    @RequestMapping("/error")
    public void handleError(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        Object statusAttr = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        Object pathAttr = request.getAttribute(RequestDispatcher.ERROR_REQUEST_URI);
        int status = statusAttr != null ? Integer.parseInt(statusAttr.toString()) : 0;
        String path = pathAttr != null ? pathAttr.toString() : "";

        boolean isClientRoute = status == 404
                && !path.startsWith("/api")
                && !path.startsWith("/uploads")
                && !path.startsWith("/h2-console")
                && !path.contains(".");

        if (isClientRoute) {
            request.getRequestDispatcher("/index.html").forward(request, response);
            return;
        }

        response.setStatus(status == 0 ? HttpServletResponse.SC_NOT_FOUND : status);
        response.setContentType("text/plain;charset=UTF-8");
        response.getWriter().write("Not found");
    }
}
