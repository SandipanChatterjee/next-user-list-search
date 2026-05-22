import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import styles from "./page.module.css";

async function loginAction(formData: FormData) {
  "use server";

  const username = formData.get("username")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString().trim() ?? "";

  if (username === "admin" && password === "password") {
    const cookieStore = await cookies();
    cookieStore.set({
      name: "auth",
      value: "DUMMY_TOKEN",
      path: "/",
      httpOnly: true,
    });

    redirect("/dashboard/users");
  }

  redirect("/login?error=invalid");
}

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const invalidLogin = searchParams?.error === "invalid";

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Sign in</h1>
          <p className={styles.subtitle}>
            Use <strong>admin</strong> / <strong>password</strong> for demo
            login.
          </p>
        </div>

        <form action={loginAction} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="username" className={styles.label}>
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              className={styles.input}
              placeholder="admin"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className={styles.input}
              placeholder="password"
            />
          </div>

          {invalidLogin ? (
            <p className={styles.error}>Invalid username or password.</p>
          ) : null}

          <button type="submit" className={styles.button}>
            Log in
          </button>
        </form>
      </section>
    </main>
  );
}
