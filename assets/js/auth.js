const CampusLinkAuth = (() => {
  const STORAGE_KEY = "campusLinkAuth";
  const users = {
    student: {
      username: "test123",
      password: "test1234",
      role: "student",
    },
    tutor: {
      username: "tutor123",
      password: "test1234",
      role: "tutor",
    },
  };

  function normalizeRole(role) {
    return role === "tutor" ? "tutor" : "student";
  }

  function getStoredSession() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      return null;
    }
  }

  function setStoredSession(session) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }

  function clearStoredSession() {
    window.localStorage.removeItem(STORAGE_KEY);
  }

  function authenticate(username, password) {
    const user = Object.values(users).find(
      (entry) => entry.username === username.trim() && entry.password === password
    );

    return user || null;
  }

  function login(role, username, password) {
    const requestedRole = normalizeRole(role);
    const user = authenticate(username, password);

    if (!user) {
      return {
        ok: false,
        code: "invalid_credentials",
        message: "Invalid username or password.",
      };
    }

    if (user.role !== requestedRole) {
      return {
        ok: false,
        code: "wrong_role",
        message: "Please login through the correct portal.",
      };
    }

    const session = {
      username: user.username,
      role: user.role,
      loggedInAt: new Date().toISOString(),
    };

    setStoredSession(session);

    return {
      ok: true,
      user: session,
    };
  }

  function logout() {
    clearStoredSession();
  }

  function getDashboardRoute(role) {
    return normalizeRole(role) === "tutor" ? "../tutor-dashboard/" : "../student-dashboard/";
  }

  function requireRole(expectedRole, loginPath) {
    const session = getStoredSession();
    const normalizedRole = normalizeRole(expectedRole);

    if (!session || session.role !== normalizedRole) {
      const redirectTarget = `${loginPath}?role=${normalizedRole}&error=access-denied`;
      window.location.href = redirectTarget;
      return null;
    }

    return session;
  }

  return {
    users,
    login,
    logout,
    getSession: getStoredSession,
    requireRole,
    getDashboardRoute,
    normalizeRole,
  };
})();

window.CampusLinkAuth = CampusLinkAuth;
