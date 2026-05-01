export class TestData {
  static readonly VALID = {
    username: "tomsmith",
    password: "SuperSecretPassword!",
  };

  static readonly INVALID = {
    wrongBoth: { username: "wronguser", password: "wrongpassword" },
    wrongUsername: { username: "notauser", password: "SuperSecretPassword!" },
    wrongPassword: { username: "tomsmith", password: "wrongpassword" },
    emptyUsername: { username: "", password: "SuperSecretPassword!" },
    emptyPassword: { username: "tomsmith", password: "" },
    emptyBoth: { username: "", password: "" },
    sqlInjection: { username: "' OR '1'='1", password: "' OR '1'='1" },
    xssAttempt: { username: "<script>alert('xss')</script>", password: "password" },
  };
}
