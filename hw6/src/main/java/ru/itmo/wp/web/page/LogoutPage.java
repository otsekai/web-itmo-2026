package ru.itmo.wp.web.page;

import ru.itmo.wp.model.domain.Event;
import ru.itmo.wp.model.domain.Type;
import ru.itmo.wp.model.domain.User;
import ru.itmo.wp.web.exception.RedirectException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@SuppressWarnings({"unused"})
<<<<<<< HEAD
public class LogoutPage {
    private void action(HttpServletRequest request, Map<String, Object> view) {
        request.getSession().removeAttribute("user");
        request.getSession().setAttribute("message", "Good bye. Hope to see you soon!");
=======
public class LogoutPage extends BasePage {
    protected void action(HttpServletRequest request, Map<String, Object> view) {
        User user = super.getUser();

        if (user != null) {
            Event event = new Event();
            event.setUserId(user.getId());
            event.setType(Type.LOGOUT);
            super.eventService.registerEvent(event);
        }

        super.removeUser();
        super.setMessage("Good bye. Hope to see you soon!");

>>>>>>> 4375a39 (add solution for hw6)
        throw new RedirectException("/index");
    }
}
