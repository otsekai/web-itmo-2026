import com.github.mjeanroy.junit.servers.tomcat.EmbeddedTomcat;
import org.apache.catalina.Context;
import org.apache.catalina.Session;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.message.BasicHeader;

import java.util.Collections;

public class TestUtils {
    public static CloseableHttpClient createClientWithPassedCaptcha(EmbeddedTomcat tomcat, boolean decompress) {
        Context context = (Context) tomcat.getDelegate().getHost()
                .findChild(tomcat.getServletContext().getContextPath());
        Session session = context.getManager().createSession(null);
        session.getSession().setAttribute("captchaEnabled", true);

        HttpClientBuilder builder = HttpClients.custom().setDefaultHeaders(Collections.singletonList(
                new BasicHeader("Cookie", "JSESSIONID=" + session.getId())));
        if (!decompress) {
            builder.disableContentCompression();
        }
        return builder.build();
    }

    public static void assertNearlyEquals(int expected, int actual) {
        if (!(actual >= expected * 0.8 && actual <= expected * 1.25)) {
            throw new RuntimeException("Failed assertNearlyEquals: expected " + expected + ", actual " + actual + ".");
        }
    }
}
