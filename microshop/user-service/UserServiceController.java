@RestController
public class UserServiceController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "healthy", "service", "user-service");
    }
}